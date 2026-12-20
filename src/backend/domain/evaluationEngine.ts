import crypto from 'node:crypto';
import {
  CompetencyBreakdown,
  EvaluationReport,
  MistakeRecord,
  RecipeFormula,
  TrainingSession,
} from '../types/domain.ts';
import { Clock } from './clock.ts';

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function computeEvaluationReport(
  session: TrainingSession,
  recipe: RecipeFormula,
  mistakes: MistakeRecord[],
  clock: Clock,
  passingScore = 75
): EvaluationReport {
  const nowIso = clock.toIso();

  let scalingAndFormulation = 100;
  let thermalAndHydration = 100;
  let fermentationAndGluten = 100;
  let bakingAndCrust = 100;
  let sopDisciplineAndTiming = 100;

  if (!session.scalingVerified) {
    scalingAndFormulation -= 10;
  }

  const recSet = new Set<string>();
  const lessonSet = new Set<string>();

  for (const m of mistakes) {
    recSet.add(m.remediation);
    if (m.lessonId) lessonSet.add(m.lessonId);

    switch (m.code) {
      case 'SCALING_ERROR':
        scalingAndFormulation -= m.pointsDeducted * 2.2;
        break;
      case 'WRONG_DOUGH_TEMP':
      case 'LOW_HUMIDITY_SKINNING':
        thermalAndHydration -= m.pointsDeducted * 2.1;
        break;
      case 'SKIPPED_FOLD':
      case 'UNDER_FERMENTED':
      case 'OVER_FERMENTED':
      case 'UNDER_PROOFED':
      case 'OVER_PROOFED':
        fermentationAndGluten -= m.pointsDeducted * 1.9;
        break;
      case 'WRONG_OVEN_TEMP':
      case 'UNDER_BAKED':
      case 'OVER_BAKED':
        bakingAndCrust -= m.pointsDeducted * 2.0;
        break;
      case 'PREMATURE_SLICE':
      case 'INVALID_SEQUENCE':
      case 'INJECTED_FAULT_UNMITIGATED':
        sopDisciplineAndTiming -= m.pointsDeducted * 2.0;
        break;
    }
  }

  // Bonus / penalty for aborted sessions
  if (session.currentStage === 'ABORTED') {
    sopDisciplineAndTiming = Math.min(sopDisciplineAndTiming, 30);
    recSet.add('Batch was aborted prior to completion; review stage readiness checkpoints before restarting.');
  }

  const competencies: CompetencyBreakdown = {
    scalingAndFormulation: clampScore(scalingAndFormulation),
    thermalAndHydration: clampScore(thermalAndHydration),
    fermentationAndGluten: clampScore(fermentationAndGluten),
    bakingAndCrust: clampScore(bakingAndCrust),
    sopDisciplineAndTiming: clampScore(sopDisciplineAndTiming),
  };

  // Weighted final automated score
  const weighted =
    competencies.scalingAndFormulation * 0.2 +
    competencies.thermalAndHydration * 0.2 +
    competencies.fermentationAndGluten * 0.25 +
    competencies.bakingAndCrust * 0.2 +
    competencies.sopDisciplineAndTiming * 0.15;

  const automatedScore = clampScore(weighted);

  if (recSet.size === 0) {
    recSet.add(
      `Strong execution on ${recipe.title}: baker's percentages, fermentation kinetics, and bake profile met master benchmark.`
    );
  }

  return {
    id: `eval_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
    sessionId: session.id,
    traineeId: session.traineeId,
    recipeId: session.recipeId,
    automatedScore,
    finalScore: automatedScore,
    passed: automatedScore >= passingScore && session.currentStage !== 'ABORTED',
    competencies,
    mistakes,
    recommendations: Array.from(recSet),
    recommendedLessonIds: Array.from(lessonSet),
    instructorOverrideScore: null,
    instructorNotes: null,
    overriddenByUserId: null,
    evaluatedAt: nowIso,
    updatedAt: nowIso,
  };
}

export function applyInstructorOverride(
  report: EvaluationReport,
  overrideScore: number,
  notes: string,
  instructorUserId: string,
  clock: Clock,
  passingScore = 75
): EvaluationReport {
  const clamped = clampScore(overrideScore);
  return {
    ...report,
    finalScore: clamped,
    passed: clamped >= passingScore,
    instructorOverrideScore: clamped,
    instructorNotes: notes.trim(),
    overriddenByUserId: instructorUserId,
    updatedAt: clock.toIso(),
  };
}
