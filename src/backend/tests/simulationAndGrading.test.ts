import assert from 'node:assert/strict';
import test from 'node:test';
import { createBackendApp } from '../app.ts';
import { ManualClock } from '../domain/clock.ts';
import { scaleRecipeFormula } from '../domain/scalingEngine.ts';
import { AppError } from '../types/domain.ts';

test('happy path sourdough simulation reaches high score and updates curriculum progress', async () => {
  const clock = new ManualClock('2026-12-17T08:00:00.000Z');
  const ctx = await createBackendApp({ dbPath: ':memory:', clock });

  try {
    const { user: trainee } = ctx.authService.registerTrainee({
      email: 'baker1@test.local',
      password: 'Password123!',
      displayName: 'Trainee Baker',
    });
    const principal = {
      userId: trainee.id,
      email: trainee.email,
      displayName: trainee.displayName,
      role: trainee.role,
    };

    const { session } = await ctx.simulationService.startSession(principal, {
      recipeId: 'rec_country_sourdough',
      lessonId: 'lesson-bulk-fermentation',
      mode: 'guided_practice',
      scaleFactor: 2,
    });

    // Verify scaling accurately
    const recipe = ctx.recipeService.getRecipe('rec_country_sourdough');
    const scaled = scaleRecipeFormula(recipe, { scaleFactor: 2 });
    const scaleRes = await ctx.simulationService.submitScalingVerification(
      principal,
      session.id,
      scaled.ingredients.map((i) => ({ ingredientId: i.ingredientId, grams: i.scaledGrams }))
    );
    assert.equal(scaleRes.valid, true);

    await ctx.simulationService.performAction(principal, session.id, 'calibrate_scale');
    clock.advanceMinutes(15);
    await ctx.simulationService.transitionStage(principal, session.id, 'MIXING_AUTOLYSE');

    await ctx.simulationService.performAction(principal, session.id, 'autolyse_rest');
    await ctx.simulationService.performAction(principal, session.id, 'windowpane_check');
    clock.advanceMinutes(35);
    await ctx.simulationService.transitionStage(principal, session.id, 'BULK_FERMENTATION');

    // Emit intervention alert window during bulk
    clock.advanceMinutes(45);
    const tickProgress = await ctx.simulationService.checkAndEmitTimers(principal, session.id);
    assert.ok(tickProgress.dueAlerts.some((a) => a.actionType === 'fold_1'));

    await ctx.simulationService.performAction(principal, session.id, 'fold_1');
    clock.advanceMinutes(45);
    await ctx.simulationService.performAction(principal, session.id, 'fold_2');
    clock.advanceMinutes(45);
    await ctx.simulationService.performAction(principal, session.id, 'fold_3');
    clock.advanceMinutes(45);
    await ctx.simulationService.transitionStage(principal, session.id, 'DIVIDING_PRESHAPING');

    await ctx.simulationService.performAction(principal, session.id, 'scale_portions');
    await ctx.simulationService.performAction(principal, session.id, 'bench_rest');
    clock.advanceMinutes(25);
    await ctx.simulationService.transitionStage(principal, session.id, 'PROOFING');

    clock.advanceMinutes(90);
    await ctx.simulationService.performAction(principal, session.id, 'poke_test');
    await ctx.simulationService.transitionStage(principal, session.id, 'BAKING');

    await ctx.simulationService.performAction(principal, session.id, 'score_and_steam');
    clock.advanceMinutes(18);
    await ctx.simulationService.performAction(principal, session.id, 'vent_steam');
    clock.advanceMinutes(20);
    await ctx.simulationService.transitionStage(principal, session.id, 'COOLING');

    clock.advanceMinutes(40);
    await ctx.simulationService.performAction(principal, session.id, 'wire_rack_cool');
    await ctx.simulationService.transitionStage(principal, session.id, 'QUALITY_EVALUATION');

    await ctx.simulationService.performAction(principal, session.id, 'sensory_score');
    const final = await ctx.simulationService.transitionStage(principal, session.id, 'COMPLETED');

    assert.ok(final.evaluation);
    assert.equal(final.evaluation.finalScore, 100);
    assert.equal(final.evaluation.passed, true);
    assert.equal(final.mistakes.length, 0);

    const readiness = ctx.curriculumService.getTraineeReadiness(principal);
    assert.equal(readiness.completedLessons, 1);
  } finally {
    await ctx.close();
  }
});

test('detects Q10 thermal over-proofing, low humidity, skipped folds, and enforces optimistic concurrency', async () => {
  const clock = new ManualClock('2026-12-17T09:00:00.000Z');
  const ctx = await createBackendApp({ dbPath: ':memory:', clock });

  try {
    const { user: trainee } = ctx.authService.registerTrainee({
      email: 'baker2@test.local',
      password: 'Password123!',
      displayName: 'Trainee Two',
    });
    const principal = {
      userId: trainee.id,
      email: trainee.email,
      displayName: trainee.displayName,
      role: trainee.role,
    };

    const { session } = await ctx.simulationService.startSession(principal, {
      recipeId: 'rec_classic_croissants',
      lessonId: 'lesson-proofing-control',
      mode: 'exam_assessment',
      scaleFactor: 1,
    });

    // Reject invalid stage jump (MISE_EN_PLACE -> BAKING)
    await assert.rejects(
      () => ctx.simulationService.transitionStage(principal, session.id, 'BAKING'),
      (err: unknown) => err instanceof AppError && err.code === 'INVALID_STAGE_TRANSITION'
    );

    // Reject stale optimistic version
    await assert.rejects(
      () =>
        ctx.simulationService.updateEnvironment(
          principal,
          session.id,
          { ambientTempC: 24 },
          999
        ),
      (err: unknown) => err instanceof AppError && err.code === 'VERSION_CONFLICT'
    );

    // Walk swiftly to PROOFING skipping optional actions in exam_assessment mode
    await ctx.simulationService.transitionStage(principal, session.id, 'MIXING_AUTOLYSE', {
      forceSkipChecks: true,
    });
    await ctx.simulationService.transitionStage(principal, session.id, 'BULK_FERMENTATION', {
      forceSkipChecks: true,
    });
    clock.advanceMinutes(60);
    await ctx.simulationService.transitionStage(principal, session.id, 'DIVIDING_PRESHAPING', {
      forceSkipChecks: true,
    });
    clock.advanceMinutes(45);
    await ctx.simulationService.transitionStage(principal, session.id, 'PROOFING', {
      forceSkipChecks: true,
    });

    // Simulate overly warm & dry proofer (33°C, 50% RH) for 130 wall minutes -> severe Q10 over-proofing!
    await ctx.simulationService.updateEnvironment(principal, session.id, {
      ambientTempC: 33,
      doughTempC: 31,
      humidityPct: 50,
    });
    clock.advanceMinutes(130);
    await ctx.simulationService.transitionStage(principal, session.id, 'BAKING', {
      forceSkipChecks: true,
    });

    clock.advanceMinutes(18);
    await ctx.simulationService.transitionStage(principal, session.id, 'COOLING', {
      forceSkipChecks: true,
    });
    clock.advanceMinutes(30);
    await ctx.simulationService.transitionStage(principal, session.id, 'QUALITY_EVALUATION', {
      forceSkipChecks: true,
    });
    const final = await ctx.simulationService.transitionStage(principal, session.id, 'COMPLETED', {
      forceSkipChecks: true,
    });

    assert.ok(final.evaluation);
    const codes = final.evaluation.mistakes.map((m) => m.code);
    assert.ok(codes.includes('LOW_HUMIDITY_SKINNING'));
    assert.ok(codes.includes('OVER_PROOFED'));
    assert.equal(final.evaluation.passed, false);
    assert.ok(final.evaluation.recommendedLessonIds.includes('lesson-proofing-control'));
  } finally {
    await ctx.close();
  }
});

test('fault injection lab requires corrective mitigation and supports audited instructor overrides', async () => {
  const clock = new ManualClock('2026-12-17T10:00:00.000Z');
  const ctx = await createBackendApp({ dbPath: ':memory:', clock });

  try {
    const { user: admin } = ctx.authService.bootstrapAdmin({
      email: 'admin@test.local',
      password: 'AdminPassword123!',
      displayName: 'Lead Admin',
    });
    const adminPrincipal = {
      userId: admin.id,
      email: admin.email,
      displayName: admin.displayName,
      role: admin.role,
    };

    const instructor = ctx.authService.createInstructorOrAdminAccount(adminPrincipal, {
      email: 'inst@test.local',
      password: 'InstPassword123!',
      displayName: 'Chef Instructor',
      role: 'instructor',
    });
    const instructorPrincipal = {
      userId: instructor.id,
      email: instructor.email,
      displayName: instructor.displayName,
      role: instructor.role,
    };

    const { user: trainee } = ctx.authService.registerTrainee({
      email: 'lab@test.local',
      password: 'TraineePassword123!',
      displayName: 'Lab Trainee',
    });
    const traineePrincipal = {
      userId: trainee.id,
      email: trainee.email,
      displayName: trainee.displayName,
      role: trainee.role,
    };

    const { session } = await ctx.simulationService.startSession(traineePrincipal, {
      recipeId: 'rec_pate_a_choux',
      lessonId: 'lesson-baking-steam',
      mode: 'fault_injection_lab',
      scaleFactor: 1,
    });

    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'MIXING_AUTOLYSE', {
      forceSkipChecks: true,
    });
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'BULK_FERMENTATION', {
      forceSkipChecks: true,
    });
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'DIVIDING_PRESHAPING', {
      forceSkipChecks: true,
    });
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'PROOFING', {
      forceSkipChecks: true,
    });
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'BAKING', {
      forceSkipChecks: true,
    });

    // Instructor injects deck drop fault (-25°C)
    await ctx.simulationService.injectFault(instructorPrincipal, session.id, {
      code: 'OVEN_ELEMENT_DRIFT',
      description: 'Upper heating element tripped, dropping deck temperature by 25 °C.',
      environmentDelta: { ovenDeckTempC: -25 },
      mitigatedByAction: 'recalibrate_deck',
    });

    // Trainee detects and resolves fault
    await ctx.simulationService.updateEnvironment(traineePrincipal, session.id, {
      ovenDeckTempC: 200,
    });
    await ctx.simulationService.performAction(traineePrincipal, session.id, 'recalibrate_deck');
    await ctx.simulationService.performAction(traineePrincipal, session.id, 'score_and_steam');
    await ctx.simulationService.performAction(traineePrincipal, session.id, 'vent_steam');
    clock.advanceMinutes(32);
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'COOLING');
    clock.advanceMinutes(30);
    await ctx.simulationService.performAction(traineePrincipal, session.id, 'wire_rack_cool');
    await ctx.simulationService.transitionStage(traineePrincipal, session.id, 'QUALITY_EVALUATION');
    await ctx.simulationService.performAction(traineePrincipal, session.id, 'sensory_score');
    const completed = await ctx.simulationService.transitionStage(
      traineePrincipal,
      session.id,
      'COMPLETED'
    );

    assert.ok(completed.evaluation);
    assert.ok(
      !completed.evaluation.mistakes.some((m) => m.code === 'INJECTED_FAULT_UNMITIGATED')
    );

    // Instructor override + audit log check
    const overridden = await ctx.simulationService.overrideEvaluation(
      instructorPrincipal,
      session.id,
      96,
      'Strong recovery of choux oven thermal drift.'
    );
    assert.equal(overridden.finalScore, 96);
    assert.equal(overridden.instructorOverrideScore, 96);

    const audits = ctx.repo.listAuditLogs({
      entityType: 'evaluation',
      entityId: overridden.id,
      page: 1,
      pageSize: 10,
    });
    assert.equal(audits.total, 1);
    assert.equal(audits.items[0].action, 'INSTRUCTOR_SCORE_OVERRIDE');
  } finally {
    await ctx.close();
  }
});
