import crypto from 'node:crypto';
import {
  AppError,
  BatchStage,
  EnvironmentTelemetry,
  InjectedFault,
  MistakeRecord,
  RecipeFormula,
  StageTargetSpec,
  TERMINAL_STAGES,
  TrainingSession,
} from '../types/domain.ts';
import { Clock } from './clock.ts';

export const STAGE_SEQUENCE: BatchStage[] = [
  'MISE_EN_PLACE',
  'MIXING_AUTOLYSE',
  'BULK_FERMENTATION',
  'DIVIDING_PRESHAPING',
  'PROOFING',
  'BAKING',
  'COOLING',
  'QUALITY_EVALUATION',
  'COMPLETED',
];

export const VALID_STAGE_TRANSITIONS: Record<BatchStage, BatchStage[]> = {
  MISE_EN_PLACE: ['MIXING_AUTOLYSE', 'ABORTED'],
  MIXING_AUTOLYSE: ['BULK_FERMENTATION', 'ABORTED'],
  BULK_FERMENTATION: ['DIVIDING_PRESHAPING', 'ABORTED'],
  DIVIDING_PRESHAPING: ['PROOFING', 'ABORTED'],
  PROOFING: ['BAKING', 'ABORTED'],
  BAKING: ['COOLING', 'ABORTED'],
  COOLING: ['QUALITY_EVALUATION', 'ABORTED'],
  QUALITY_EVALUATION: ['COMPLETED', 'ABORTED'],
  COMPLETED: [],
  ABORTED: [],
};

export interface StageProgressSnapshot {
  stage: BatchStage;
  elapsedMinutes: number;
  effectiveMinutes: number;
  targetDurationMinutes: number;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  remainingEffectiveMinutes: number;
  progressFraction: number;
  rateMultiplier: number;
  status: 'in_window' | 'early' | 'overdue';
  pendingRequiredActions: string[];
  dueAlerts: {
    id: string;
    actionType: string;
    message: string;
    severity: 'info' | 'warning' | 'critical';
  }[];
}

export interface SimulationStepOutcome {
  updatedSession: TrainingSession;
  newMistakes: MistakeRecord[];
  alerts: {
    id: string;
    actionType: string;
    message: string;
    severity: 'info' | 'warning' | 'critical';
  }[];
}

function makeId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`;
}

export function getStageSpec(
  recipe: RecipeFormula,
  stage: BatchStage
): StageTargetSpec | undefined {
  return recipe.stageSpecs.find((s) => s.stage === stage);
}

/**
 * Models biological fermentation rate (Q10 ~ 2.0 per 8 °C delta) and thermal baking rate.
 */
export function computeEnvironmentRateMultiplier(
  stage: BatchStage,
  env: EnvironmentTelemetry,
  spec: StageTargetSpec | undefined
): number {
  if (!spec) return 1;

  if (stage === 'BULK_FERMENTATION' || stage === 'PROOFING') {
    const refTemp = spec.targetDoughTempC ?? spec.targetAmbientTempC;
    const effectiveTemp =
      stage === 'BULK_FERMENTATION'
        ? env.doughTempC * 0.7 + env.ambientTempC * 0.3
        : env.ambientTempC * 0.65 + env.doughTempC * 0.35;
    // Biological rate doubles roughly every 8 °C above reference
    const tempFactor = Math.pow(2, (effectiveTemp - refTemp) / 8);
    const starterFactor = Math.max(0.35, Math.min(1.75, env.starterActivity));
    return Math.round(tempFactor * starterFactor * 1000) / 1000;
  }

  if (stage === 'BAKING') {
    const targetOven = spec.targetOvenDeckTempC ?? 220;
    const delta = env.ovenDeckTempC - targetOven;
    const bakeFactor = Math.max(0.55, Math.min(1.65, 1 + delta / 120));
    return Math.round(bakeFactor * 1000) / 1000;
  }

  return 1;
}

export function computeStageProgress(
  session: TrainingSession,
  recipe: RecipeFormula,
  clock: Clock
): StageProgressSnapshot {
  const spec = getStageSpec(recipe, session.currentStage);
  const elapsedMs = Math.max(0, clock.nowMs() - Date.parse(session.stageStartedAt));
  const elapsedMinutes = Math.round((elapsedMs / 60000) * 100) / 100;

  if (!spec) {
    return {
      stage: session.currentStage,
      elapsedMinutes,
      effectiveMinutes: elapsedMinutes,
      targetDurationMinutes: 0,
      minDurationMinutes: 0,
      maxDurationMinutes: 0,
      remainingEffectiveMinutes: 0,
      progressFraction: 1,
      rateMultiplier: 1,
      status: 'in_window',
      pendingRequiredActions: [],
      dueAlerts: [],
    };
  }

  const rateMultiplier = computeEnvironmentRateMultiplier(
    session.currentStage,
    session.environment,
    spec
  );
  const effectiveMinutes = Math.round(elapsedMinutes * rateMultiplier * 100) / 100;
  const target = Math.max(1, spec.targetDurationMinutes);
  const progressFraction = Math.round((effectiveMinutes / target) * 1000) / 1000;
  const remainingEffectiveMinutes = Math.max(
    0,
    Math.round((target - effectiveMinutes) * 100) / 100
  );

  let status: StageProgressSnapshot['status'] = 'in_window';
  if (effectiveMinutes < spec.minDurationMinutes) {
    status = 'early';
  } else if (effectiveMinutes > spec.maxDurationMinutes) {
    status = 'overdue';
  }

  const completedSet = new Set(session.actionsCompletedInStage);
  const pendingRequiredActions = spec.requiredActions.filter((a) => !completedSet.has(a));

  const emittedSet = new Set(session.emittedAlerts);
  const dueAlerts = spec.interventionCheckpoints
    .filter(
      (cp) =>
        progressFraction >= cp.atFraction &&
        !emittedSet.has(cp.id) &&
        !completedSet.has(cp.actionType)
    )
    .map((cp) => ({
      id: cp.id,
      actionType: cp.actionType,
      message: cp.message,
      severity: cp.severity,
    }));

  return {
    stage: session.currentStage,
    elapsedMinutes,
    effectiveMinutes,
    targetDurationMinutes: spec.targetDurationMinutes,
    minDurationMinutes: spec.minDurationMinutes,
    maxDurationMinutes: spec.maxDurationMinutes,
    remainingEffectiveMinutes,
    progressFraction,
    rateMultiplier,
    status,
    pendingRequiredActions,
    dueAlerts,
  };
}

function buildMistake(
  sessionId: string,
  stage: BatchStage,
  code: MistakeRecord['code'],
  severity: MistakeRecord['severity'],
  pointsDeducted: number,
  summary: string,
  remediation: string,
  lessonId: string | undefined,
  nowIso: string,
  injected = false
): MistakeRecord {
  return {
    id: makeId('mst'),
    sessionId,
    code,
    stage,
    severity,
    pointsDeducted,
    summary,
    remediation,
    lessonId,
    injected,
    detectedAt: nowIso,
  };
}

export function assertSessionMutable(session: TrainingSession): void {
  if (TERMINAL_STAGES.has(session.currentStage)) {
    throw new AppError(
      409,
      'SESSION_TERMINAL',
      `Session ${session.id} is already in terminal stage "${session.currentStage}" and cannot be modified.`
    );
  }
}

export function updateSessionEnvironment(
  session: TrainingSession,
  recipe: RecipeFormula,
  patch: Partial<EnvironmentTelemetry>,
  clock: Clock
): SimulationStepOutcome {
  assertSessionMutable(session);
  const nowIso = clock.toIso();
  const nextEnv: EnvironmentTelemetry = {
    ambientTempC: patch.ambientTempC ?? session.environment.ambientTempC,
    doughTempC: patch.doughTempC ?? session.environment.doughTempC,
    humidityPct: patch.humidityPct ?? session.environment.humidityPct,
    ovenDeckTempC: patch.ovenDeckTempC ?? session.environment.ovenDeckTempC,
    starterActivity: patch.starterActivity ?? session.environment.starterActivity,
  };

  const newMistakes: MistakeRecord[] = [];
  const spec = getStageSpec(recipe, session.currentStage);

  if (
    (session.currentStage === 'MIXING_AUTOLYSE' || session.currentStage === 'BULK_FERMENTATION') &&
    patch.doughTempC !== undefined
  ) {
    const targetDdt = spec?.targetDoughTempC ?? recipe.targetDesiredDoughTempC;
    const delta = Math.abs(nextEnv.doughTempC - targetDdt);
    if (delta > 3) {
      newMistakes.push(
        buildMistake(
          session.id,
          session.currentStage,
          'WRONG_DOUGH_TEMP',
          delta > 6 ? 'critical' : 'major',
          delta > 6 ? 14 : 8,
          `Final dough temperature ${nextEnv.doughTempC}°C deviates by ${Math.round(delta * 10) / 10}°C from target DDT (${targetDdt}°C).`,
          'Recalculate Desired Dough Temperature (DDT) water adjustment before mixing next batch.',
          'lesson-ddt-hydration',
          nowIso
        )
      );
    }
  }

  if (session.currentStage === 'PROOFING' && nextEnv.humidityPct < 65) {
    newMistakes.push(
      buildMistake(
        session.id,
        'PROOFING',
        'LOW_HUMIDITY_SKINNING',
        'minor',
        5,
        `Proofing humidity dropped to ${nextEnv.humidityPct}% (< 65%), risking crust skinning and restricted oven spring.`,
        'Raise proofer relative humidity to 75–80% or cover trays with damp linen.',
        'lesson-proofing-control',
        nowIso
      )
    );
  }

  if (session.currentStage === 'BAKING' && patch.ovenDeckTempC !== undefined) {
    const targetOven = spec?.targetOvenDeckTempC ?? recipe.targetOvenTempC;
    const ovenDelta = Math.abs(nextEnv.ovenDeckTempC - targetOven);
    if (ovenDelta > 15) {
      newMistakes.push(
        buildMistake(
          session.id,
          'BAKING',
          'WRONG_OVEN_TEMP',
          ovenDelta > 30 ? 'critical' : 'major',
          ovenDelta > 30 ? 16 : 9,
          `Oven deck temperature ${nextEnv.ovenDeckTempC}°C misses target ${targetOven}°C by ${ovenDelta}°C.`,
          'Verify hearth thermal equilibrium with an infrared thermometer and preheat at least 45 minutes.',
          'lesson-baking-steam',
          nowIso
        )
      );
    }
  }

  const nextSession: TrainingSession = {
    ...session,
    environment: nextEnv,
    version: session.version + 1,
    updatedAt: nowIso,
  };

  const progress = computeStageProgress(nextSession, recipe, clock);
  const alerts = progress.dueAlerts;
  if (alerts.length > 0) {
    nextSession.emittedAlerts = Array.from(
      new Set([...nextSession.emittedAlerts, ...alerts.map((a) => a.id)])
    );
  }

  return { updatedSession: nextSession, newMistakes, alerts };
}

export function recordSessionAction(
  session: TrainingSession,
  recipe: RecipeFormula,
  actionType: string,
  clock: Clock
): SimulationStepOutcome {
  assertSessionMutable(session);
  const nowIso = clock.toIso();
  const normalizedAction = actionType.trim().toLowerCase();

  // Check if this action mitigates an active injected fault
  let mitigatedAny = false;
  const updatedFaults: InjectedFault[] = session.injectedFaults.map((fault) => {
    if (
      !fault.mitigated &&
      fault.mitigatedByAction &&
      fault.mitigatedByAction.toLowerCase() === normalizedAction
    ) {
      mitigatedAny = true;
      return { ...fault, mitigated: true };
    }
    return fault;
  });

  const nextActions = Array.from(
    new Set([...session.actionsCompletedInStage, normalizedAction])
  );

  const nextSession: TrainingSession = {
    ...session,
    actionsCompletedInStage: nextActions,
    injectedFaults: updatedFaults,
    version: session.version + 1,
    updatedAt: nowIso,
  };

  const progress = computeStageProgress(nextSession, recipe, clock);
  if (progress.dueAlerts.length > 0) {
    nextSession.emittedAlerts = Array.from(
      new Set([...nextSession.emittedAlerts, ...progress.dueAlerts.map((a) => a.id)])
    );
  }

  const alerts = [...progress.dueAlerts];
  if (mitigatedAny) {
    alerts.push({
      id: `mitigated_${normalizedAction}_${nowIso}`,
      actionType: normalizedAction,
      message: `Corrective action "${normalizedAction}" successfully stabilized the injected process fault.`,
      severity: 'info',
    });
  }

  return { updatedSession: nextSession, newMistakes: [], alerts };
}

export function injectSessionFault(
  session: TrainingSession,
  faultInput: {
    code: string;
    description: string;
    environmentDelta?: Partial<EnvironmentTelemetry>;
    mitigatedByAction?: string;
  },
  clock: Clock
): { updatedSession: TrainingSession; fault: InjectedFault } {
  assertSessionMutable(session);
  const nowIso = clock.toIso();

  const fault: InjectedFault = {
    id: makeId('flt'),
    code: faultInput.code,
    stage: session.currentStage,
    description: faultInput.description,
    environmentDelta: faultInput.environmentDelta,
    mitigatedByAction: faultInput.mitigatedByAction,
    mitigated: false,
    injectedAt: nowIso,
  };

  const delta = faultInput.environmentDelta ?? {};
  const nextEnv: EnvironmentTelemetry = {
    ambientTempC:
      session.environment.ambientTempC + (delta.ambientTempC ?? 0),
    doughTempC: session.environment.doughTempC + (delta.doughTempC ?? 0),
    humidityPct: Math.max(
      15,
      Math.min(100, session.environment.humidityPct + (delta.humidityPct ?? 0))
    ),
    ovenDeckTempC:
      session.environment.ovenDeckTempC + (delta.ovenDeckTempC ?? 0),
    starterActivity: Math.max(
      0.2,
      Math.min(2, session.environment.starterActivity + (delta.starterActivity ?? 0))
    ),
  };

  const updatedSession: TrainingSession = {
    ...session,
    environment: nextEnv,
    injectedFaults: [...session.injectedFaults, fault],
    version: session.version + 1,
    updatedAt: nowIso,
  };

  return { updatedSession, fault };
}

export function advanceBatchStage(
  session: TrainingSession,
  recipe: RecipeFormula,
  targetStage: BatchStage,
  clock: Clock,
  options: { forceSkipChecks?: boolean } = {}
): SimulationStepOutcome {
  assertSessionMutable(session);
  const allowedTargets = VALID_STAGE_TRANSITIONS[session.currentStage];
  if (!allowedTargets.includes(targetStage)) {
    throw new AppError(
      400,
      'INVALID_STAGE_TRANSITION',
      `Invalid stage transition from "${session.currentStage}" to "${targetStage}". Allowed transitions: ${allowedTargets.join(', ') || 'none'}.`
    );
  }

  const nowIso = clock.toIso();
  const newMistakes: MistakeRecord[] = [];
  const currentStage = session.currentStage;
  const spec = getStageSpec(recipe, currentStage);
  const progress = computeStageProgress(session, recipe, clock);

  if (targetStage !== 'ABORTED' && spec) {
    // 1. Check missing required actions (e.g. skipped stretch & folds or forgot steam injection)
    const missingActions = progress.pendingRequiredActions;
    if (missingActions.length > 0) {
      if (!options.forceSkipChecks && session.mode === 'guided_practice') {
        throw new AppError(
          400,
          'VALIDATION_ERROR',
          `Cannot leave stage "${currentStage}" before completing required actions: ${missingActions.join(', ')}.`,
          { missingActions }
        );
      }
      for (const missing of missingActions) {
        const isFold = missing.includes('fold');
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            isFold ? 'SKIPPED_FOLD' : 'INVALID_SEQUENCE',
            isFold ? 'major' : 'minor',
            isFold ? 10 : 6,
            `Left "${currentStage}" without executing required SOP action "${missing}".`,
            isFold
              ? 'Perform coil/stretch folds during the first 90 minutes of bulk fermentation to build gluten strength.'
              : `Complete "${missing}" before advancing past ${currentStage}.`,
            isFold ? 'lesson-bulk-fermentation' : 'lesson-mise-en-place',
            nowIso
          )
        );
      }
    }

    // 2. Check timing windows for fermentation / proofing / baking / cooling
    if (currentStage === 'BULK_FERMENTATION') {
      if (progress.effectiveMinutes < spec.minDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'UNDER_FERMENTED',
            'major',
            12,
            `Bulk fermentation ended early (${progress.effectiveMinutes} effective min vs min ${spec.minDurationMinutes} min).`,
            'Monitor dough volume expansion (+40–50%) and edge doming rather than clock time alone.',
            'lesson-bulk-fermentation',
            nowIso
          )
        );
      } else if (progress.effectiveMinutes > spec.maxDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'OVER_FERMENTED',
            'major',
            14,
            `Bulk fermentation exceeded safe window (${progress.effectiveMinutes} effective min vs max ${spec.maxDurationMinutes} min), weakening gluten matrix.`,
            'Account for warmer dough/ambient temperatures using Q10 fermentation speed and divide earlier.',
            'lesson-bulk-fermentation',
            nowIso
          )
        );
      }
    } else if (currentStage === 'PROOFING') {
      if (progress.effectiveMinutes < spec.minDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'UNDER_PROOFED',
            'major',
            12,
            `Ended proofing prematurely (${progress.effectiveMinutes} effective min vs min ${spec.minDurationMinutes} min); risk of dense crumb & blowouts.`,
            'Perform the finger-poke indentation test before loading the oven.',
            'lesson-proofing-control',
            nowIso
          )
        );
      } else if (progress.effectiveMinutes > spec.maxDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'OVER_PROOFED',
            'critical',
            16,
            `Dough over-proofed (${progress.effectiveMinutes} effective min vs max ${spec.maxDurationMinutes} min), collapsing structure before bake.`,
            'Lower proofer temperature or load oven immediately when poke test springs back slowly by half.',
            'lesson-proofing-control',
            nowIso
          )
        );
      }
    } else if (currentStage === 'BAKING') {
      if (progress.effectiveMinutes < spec.minDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'UNDER_BAKED',
            'critical',
            15,
            `Pulled batch early at ${progress.effectiveMinutes} thermal-equivalent min (min ${spec.minDurationMinutes} min); risk of gummy interior.`,
            'Verify core temperature (96–98 °C for lean loaves, 92 °C for enriched) and golden crust color.',
            'lesson-baking-steam',
            nowIso
          )
        );
      } else if (progress.effectiveMinutes > spec.maxDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'OVER_BAKED',
            'major',
            11,
            `Bake ran past target window (${progress.effectiveMinutes} thermal-equivalent min vs max ${spec.maxDurationMinutes} min); excessive moisture loss.`,
            'Vent steam on schedule and drop deck heat 10–15 °C during second half of bake if browning rapidly.',
            'lesson-baking-steam',
            nowIso
          )
        );
      }

      // Also inspect oven deck temperature even if user didn't tweak it mid-bake
      const targetOven = spec.targetOvenDeckTempC ?? recipe.targetOvenTempC;
      if (Math.abs(session.environment.ovenDeckTempC - targetOven) > 15) {
        newMistakes.push(
          buildMistake(
            session.id,
            'BAKING',
            'WRONG_OVEN_TEMP',
            'major',
            10,
            `Baked at ${session.environment.ovenDeckTempC}°C instead of target ${targetOven}°C.`,
            'Calibrate deck thermostat before loading the batch.',
            'lesson-baking-steam',
            nowIso
          )
        );
      }
    } else if (currentStage === 'COOLING') {
      if (progress.elapsedMinutes < spec.minDurationMinutes) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'PREMATURE_SLICE',
            'minor',
            6,
            `Evaluated/sliced product after only ${progress.elapsedMinutes} min cooling (min ${spec.minDurationMinutes} min); starch retrogradation incomplete.`,
            'Allow loaves and tortes to cool on wire racks until core stabilizes below 32 °C.',
            'lesson-cooling-sensory',
            nowIso
          )
        );
      }
    }

    // 3. Flag unmitigated injected faults belonging to the stage we are leaving
    for (const fault of session.injectedFaults) {
      if (fault.stage === currentStage && !fault.mitigated) {
        newMistakes.push(
          buildMistake(
            session.id,
            currentStage,
            'INJECTED_FAULT_UNMITIGATED',
            'major',
            10,
            `Injected lab fault "${fault.code}" (${fault.description}) was not mitigated before leaving ${currentStage}.`,
            fault.mitigatedByAction
              ? `Execute corrective intervention "${fault.mitigatedByAction}" during ${currentStage}.`
              : 'Monitor environment telemetry and apply SOP corrective action before advancing.',
            'lesson-fault-troubleshooting',
            nowIso,
            true
          )
        );
      }
    }
  }

  const nextSession: TrainingSession = {
    ...session,
    currentStage: targetStage,
    stageStartedAt: nowIso,
    completedAt: TERMINAL_STAGES.has(targetStage) ? nowIso : null,
    actionsCompletedInStage: [],
    emittedAlerts: [],
    version: session.version + 1,
    updatedAt: nowIso,
  };

  return {
    updatedSession: nextSession,
    newMistakes,
    alerts: [],
  };
}
