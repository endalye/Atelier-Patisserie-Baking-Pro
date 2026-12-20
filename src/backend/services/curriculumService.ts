import crypto from 'node:crypto';
import { AuthPrincipal } from '../auth/authService.ts';
import { Clock } from '../domain/clock.ts';
import { BakeryRepository } from '../repositories/bakeryRepository.ts';
import {
  AppError,
  Cohort,
  CurriculumLesson,
  CurriculumModule,
  TraineeProgressRecord,
} from '../types/domain.ts';

export class CurriculumService {
  constructor(
    private readonly repo: BakeryRepository,
    private readonly clock: Clock
  ) {}

  getCurriculumTree(): (CurriculumModule & { lessons: CurriculumLesson[] })[] {
    const modules = this.repo.listModules();
    const lessons = this.repo.listLessons();
    return modules.map((mod) => ({
      ...mod,
      lessons: lessons.filter((l) => l.moduleId === mod.id),
    }));
  }

  getTraineeReadiness(actor: AuthPrincipal, targetTraineeId?: string): {
    traineeId: string;
    totalLessons: number;
    completedLessons: number;
    readinessPct: number;
    readyForExam: boolean;
    progress: TraineeProgressRecord[];
  } {
    const traineeId = targetTraineeId ?? actor.userId;
    if (actor.role === 'trainee' && traineeId !== actor.userId) {
      throw new AppError(403, 'FORBIDDEN', 'Trainees can only view their own progress.');
    }

    const lessons = this.repo.listLessons();
    const progress = this.repo.getTraineeProgress(traineeId);
    const completedLessons = progress.filter((p) => p.completed).length;
    const totalLessons = lessons.length;
    const readinessPct =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return {
      traineeId,
      totalLessons,
      completedLessons,
      readinessPct,
      readyForExam: readinessPct >= 75,
      progress,
    };
  }

  listCohorts(actor: AuthPrincipal): Cohort[] {
    const all = this.repo.listCohorts();
    if (actor.role === 'admin' || actor.role === 'instructor') {
      return all;
    }
    return all.filter((c) => this.repo.isUserInCohort(c.id, actor.userId));
  }

  createCohort(
    actor: AuthPrincipal,
    input: {
      name: string;
      code: string;
      instructorId?: string;
      startDate: string;
      endDate: string;
    }
  ): Cohort {
    if (actor.role !== 'instructor' && actor.role !== 'admin') {
      throw new AppError(403, 'FORBIDDEN', 'Only instructors or admins can create cohorts.');
    }

    const instructorId =
      actor.role === 'admin' && input.instructorId ? input.instructorId : actor.userId;
    const nowIso = this.clock.toIso();
    const cohort: Cohort = {
      id: `coh_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      name: input.name.trim(),
      code: input.code.trim().toUpperCase(),
      instructorId,
      startDate: input.startDate,
      endDate: input.endDate,
      createdAt: nowIso,
    };
    this.repo.upsertCohort(cohort);
    this.repo.insertAuditLog({
      id: `aud_${crypto.randomUUID().slice(0, 12)}`,
      actorUserId: actor.userId,
      actorRole: actor.role,
      action: 'COHORT_CREATED',
      entityType: 'cohort',
      entityId: cohort.id,
      details: { code: cohort.code, name: cohort.name },
      createdAt: nowIso,
    });
    return cohort;
  }

  enrollTraineeInCohort(actor: AuthPrincipal, cohortId: string, traineeId: string): void {
    if (actor.role !== 'instructor' && actor.role !== 'admin') {
      throw new AppError(403, 'FORBIDDEN', 'Only instructors or admins can enroll trainees.');
    }
    const cohort = this.repo.getCohortById(cohortId);
    if (!cohort) {
      throw new AppError(404, 'NOT_FOUND', `Cohort "${cohortId}" not found.`);
    }
    if (actor.role === 'instructor' && cohort.instructorId !== actor.userId) {
      throw new AppError(
        403,
        'FORBIDDEN',
        'Instructors can only enroll trainees in their own cohorts.'
      );
    }
    const trainee = this.repo.getUserById(traineeId);
    if (!trainee) {
      throw new AppError(404, 'NOT_FOUND', `User "${traineeId}" not found.`);
    }
    const nowIso = this.clock.toIso();
    this.repo.enrollTrainee(cohortId, traineeId, nowIso);
    this.repo.insertAuditLog({
      id: `aud_${crypto.randomUUID().slice(0, 12)}`,
      actorUserId: actor.userId,
      actorRole: actor.role,
      action: 'TRAINEE_ENROLLED',
      entityType: 'cohort',
      entityId: cohortId,
      details: { traineeId },
      createdAt: nowIso,
    });
  }

  getCohortLeaderboard(actor: AuthPrincipal, cohortId: string) {
    const cohort = this.repo.getCohortById(cohortId);
    if (!cohort) {
      throw new AppError(404, 'NOT_FOUND', `Cohort "${cohortId}" not found.`);
    }
    if (actor.role !== 'admin' && !this.repo.isUserInCohort(cohortId, actor.userId)) {
      throw new AppError(
        403,
        'FORBIDDEN',
        'You must belong to this cohort to view its leaderboard.'
      );
    }
    return {
      cohort,
      standings: this.repo.getCohortLeaderboard(cohortId),
    };
  }
}
