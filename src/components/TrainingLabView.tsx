import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  FlaskConical,
  History,
  Lock,
  LogOut,
  Play,
  RefreshCw,
  Scale,
  Shield,
  Thermometer,
  Trophy,
  UserPlus,
  Users,
  Wrench,
  XCircle,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  AuditLogEntry,
  BackendUserRole,
  BatchStage,
  Cohort,
  CohortStanding,
  CurriculumModuleWithLessons,
  EnvironmentTelemetry,
  NEXT_STAGE_MAP,
  PIPELINE_STAGES,
  RealtimeEventEnvelope,
  RecipeFormula,
  ScaledBatchResult,
  SessionDetailsResponse,
  SessionMode,
  TraineeReadinessResponse,
  TrainingSession,
} from '../lib/trainingApi';

type LabTab = 'workbench' | 'history' | 'curriculum' | 'instructor';
type AuthPanelMode = 'login' | 'register' | 'bootstrap';

function formatStageLabel(stage: BatchStage): string {
  return stage
    .toLowerCase()
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function formatActionLabel(action: string): string {
  return action
    .toLowerCase()
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function TrainingLabView() {
  const {
    user: firebaseUser,
    isDemoMode,
    openAuthModal,
    backendUser,
    backendAuthSource,
    backendLoading,
    backendError,
    trainingApi,
    loginLab,
    registerLab,
    bootstrapLabAdmin,
    signOutLab,
    signInWithGoogle,
    refreshBackendSession,
  } = useAuth();
  const { t, isRtl } = useI18n();
  const arrowChar = isRtl ? '←' : '→';

  // Auth form state
  const [authMode, setAuthMode] = useState<AuthPanelMode>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authDisplayName, setAuthDisplayName] = useState('');
  const [authPasscode, setAuthPasscode] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authLocalError, setAuthLocalError] = useState<string | null>(null);

  // Navigation & Global Backend Data
  const [activeTab, setActiveTab] = useState<LabTab>('workbench');
  const [recipes, setRecipes] = useState<RecipeFormula[]>([]);
  const [curriculum, setCurriculum] = useState<CurriculumModuleWithLessons[]>([]);
  const [readiness, setReadiness] = useState<TraineeReadinessResponse | null>(null);
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [sessionsTotal, setSessionsTotal] = useState(0);
  const [stageFilter, setStageFilter] = useState<string>('');
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);

  // Batch Setup / Scaling Workbench State
  const [showNewBatchForm, setShowNewBatchForm] = useState(true);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>('');
  const [scaleFactor, setScaleFactor] = useState<number>(1);
  const [substitutions, setSubstitutions] = useState<Record<string, string>>({});
  const [scaledPreview, setScaledPreview] = useState<ScaledBatchResult | null>(null);
  const [scalingBusy, setScalingBusy] = useState(false);
  const [sessionMode, setSessionMode] = useState<SessionMode>('guided_practice');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [selectedCohortId, setSelectedCohortId] = useState<string>('');
  const [startingSession, setStartingSession] = useState(false);

  // Active Session State
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [activeDetails, setActiveDetails] = useState<SessionDetailsResponse | null>(null);
  const [wsStatus, setWsStatus] = useState<'connecting' | 'connected' | 'reconnecting' | 'disconnected'>('disconnected');
  const [liveFeed, setLiveFeed] = useState<RealtimeEventEnvelope[]>([]);
  const [sessionBusy, setSessionBusy] = useState(false);
  const [sessionFeedback, setSessionFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  // Scaling check editable weights (Mise en Place)
  const [scalingInputs, setScalingInputs] = useState<Record<string, number>>({});
  // Environment Telemetry Draft
  const [envDraft, setEnvDraft] = useState<EnvironmentTelemetry>({
    ambientTempC: 22,
    doughTempC: 25,
    humidityPct: 75,
    ovenDeckTempC: 230,
    starterActivity: 1.0,
  });

  // Curriculum & Leaderboard
  const [leaderboardCohortId, setLeaderboardCohortId] = useState<string>('');
  const [leaderboardData, setLeaderboardData] = useState<{ cohort: Cohort; standings: CohortStanding[] } | null>(null);
  const [newCohortName, setNewCohortName] = useState('');
  const [newCohortCode, setNewCohortCode] = useState('');
  const [newCohortStart, setNewCohortStart] = useState(() => new Date().toISOString().slice(0, 10));
  const [newCohortEnd, setNewCohortEnd] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 3);
    return d.toISOString().slice(0, 10);
  });

  // Instructor / Admin Console
  const [faultSessionId, setFaultSessionId] = useState('');
  const [faultCode, setFaultCode] = useState('OVEN_ELEMENT_DRIFT');
  const [faultDesc, setFaultDesc] = useState('Deck thermostat dropped 25°C mid-bake.');
  const [faultOvenDelta, setFaultOvenDelta] = useState(-25);
  const [faultMitigationAction, setFaultMitigationAction] = useState('recalibrate_deck');
  const [overrideSessionId, setOverrideSessionId] = useState('');
  const [overrideScore, setOverrideScore] = useState(88);
  const [overrideNotes, setOverrideNotes] = useState('');
  const [enrollCohortId, setEnrollCohortId] = useState('');
  const [enrollTraineeId, setEnrollTraineeId] = useState('');
  const [adminUserEmail, setAdminUserEmail] = useState('');
  const [adminUserPassword, setAdminUserPassword] = useState('');
  const [adminUserDisplayName, setAdminUserDisplayName] = useState('');
  const [adminUserRole, setAdminUserRole] = useState<BackendUserRole>('instructor');
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [consoleMsg, setConsoleMsg] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  const selectedRecipe = useMemo(
    () => recipes.find((r) => r.id === selectedRecipeId) ?? recipes[0] ?? null,
    [recipes, selectedRecipeId]
  );

  const activeRecipe = useMemo(
    () => (activeDetails ? recipes.find((r) => r.id === activeDetails.session.recipeId) ?? null : null),
    [activeDetails, recipes]
  );

  const activeStageSpec = useMemo(() => {
    if (!activeDetails || !activeRecipe) return undefined;
    return activeRecipe.stageSpecs.find((s) => s.stage === activeDetails.session.currentStage);
  }, [activeDetails, activeRecipe]);

  const allLessons = useMemo(
    () => curriculum.flatMap((m) => m.lessons),
    [curriculum]
  );

  const loadWorkspaceBootstrap = useCallback(async () => {
    if (!backendUser) return;
    setLoadingWorkspace(true);
    setGlobalError(null);
    try {
      const [recRes, currRes, progRes, cohRes, sesRes] = await Promise.all([
        trainingApi.listRecipes({ pageSize: 50 }),
        trainingApi.getCurriculum(),
        trainingApi.getMyProgress(),
        trainingApi.listCohorts(),
        trainingApi.listSessions({ pageSize: 25 }),
      ]);
      setRecipes(recRes.items);
      if (recRes.items.length > 0) {
        setSelectedRecipeId((prev) => prev || recRes.items[0].id);
      }
      setCurriculum(currRes);
      setReadiness(progRes);
      setCohorts(cohRes);
      if (cohRes.length > 0) {
        setLeaderboardCohortId((prev) => prev || cohRes[0].id);
        setEnrollCohortId((prev) => prev || cohRes[0].id);
      }
      setSessions(sesRes.items);
      setSessionsTotal(sesRes.meta?.total ?? sesRes.items.length);

      if (backendUser.role === 'instructor' || backendUser.role === 'admin') {
        const auditRes = await trainingApi.listAuditLogs({ pageSize: 20 });
        setAuditLogs(auditRes.items);
      }
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Failed to load training lab data.');
    } finally {
      setLoadingWorkspace(false);
    }
  }, [backendUser, trainingApi]);

  useEffect(() => {
    void loadWorkspaceBootstrap();
  }, [loadWorkspaceBootstrap]);

  // Live preview scaling whenever recipe, scaleFactor, or substitutions change
  useEffect(() => {
    if (!backendUser || !selectedRecipeId) return;
    let cancelled = false;
    setScalingBusy(true);
    const timer = setTimeout(() => {
      void trainingApi
        .scaleRecipe(selectedRecipeId, {
          scaleFactor,
          substitutions: Object.keys(substitutions).length > 0 ? substitutions : undefined,
        })
        .then((res) => {
          if (!cancelled) {
            setScaledPreview(res);
          }
        })
        .catch(() => {
          // ignore transient preview error
        })
        .finally(() => {
          if (!cancelled) setScalingBusy(false);
        });
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [backendUser, scaleFactor, selectedRecipeId, substitutions, trainingApi]);

  // Load Active Session Details
  const fetchActiveSessionDetails = useCallback(
    async (sessionId: string) => {
      try {
        const details = await trainingApi.getSession(sessionId);
        setActiveDetails(details);
        setEnvDraft(details.session.environment);
        setFaultSessionId(details.session.id);
        setOverrideSessionId(details.session.id);

        const rec = recipes.find((r) => r.id === details.session.recipeId);
        if (rec) {
          const scaled = await trainingApi.scaleRecipe(rec.id, {
            scaleFactor: details.session.scaleFactor,
            substitutions: details.session.appliedSubstitutions,
          });
          setScalingInputs((prev) => {
            const next: Record<string, number> = {};
            for (const line of scaled.ingredients) {
              next[line.ingredientId] = prev[line.ingredientId] ?? line.scaledGrams;
            }
            return next;
          });
        }
      } catch (err) {
        setSessionFeedback({
          kind: 'error',
          text: err instanceof Error ? err.message : 'Unable to load session details.',
        });
      }
    },
    [recipes, trainingApi]
  );

  // Ref to latest refresh callback for WebSocket events
  const activeSessionIdRef = useRef<string | null>(null);
  activeSessionIdRef.current = activeSessionId;

  useEffect(() => {
    if (!backendUser || !activeSessionId) {
      setWsStatus('disconnected');
      return;
    }

    const disconnect = trainingApi.connectSessionWebSocket(activeSessionId, {
      onStatusChange: setWsStatus,
      onEvent: (evt) => {
        setLiveFeed((prev) => [evt, ...prev].slice(0, 40));
        if (
          evt.type === 'session.state_changed' ||
          evt.type === 'session.mistake_detected' ||
          evt.type === 'session.fault_injected' ||
          evt.type === 'session.evaluated' ||
          evt.type === 'session.intervention_alert'
        ) {
          const sid = activeSessionIdRef.current;
          if (sid) {
            void fetchActiveSessionDetails(sid);
          }
          if (evt.type === 'session.evaluated' || evt.type === 'session.state_changed') {
            void trainingApi.getMyProgress().then(setReadiness).catch(() => {});
            void trainingApi
              .listSessions({ pageSize: 25, stage: stageFilter || undefined })
              .then((res) => {
                setSessions(res.items);
                setSessionsTotal(res.meta?.total ?? res.items.length);
              })
              .catch(() => {});
          }
        }
      },
    });

    return () => {
      disconnect();
    };
  }, [activeSessionId, backendUser, fetchActiveSessionDetails, stageFilter, trainingApi]);

  // Periodic timer sync while active non-terminal session is open
  useEffect(() => {
    if (!backendUser || !activeSessionId || !activeDetails) return;
    if (
      activeDetails.session.currentStage === 'COMPLETED' ||
      activeDetails.session.currentStage === 'ABORTED'
    ) {
      return;
    }
    const id = setInterval(() => {
      void trainingApi
        .tickTimers(activeSessionId)
        .then((progress) => {
          setActiveDetails((prev) => (prev ? { ...prev, progress } : prev));
        })
        .catch(() => {});
    }, 15000);
    return () => clearInterval(id);
  }, [activeDetails?.session.currentStage, activeSessionId, backendUser, trainingApi]);

  // Load Leaderboard when cohort changes
  useEffect(() => {
    if (!backendUser || !leaderboardCohortId) {
      setLeaderboardData(null);
      return;
    }
    void trainingApi
      .getCohortLeaderboard(leaderboardCohortId)
      .then(setLeaderboardData)
      .catch(() => setLeaderboardData(null));
  }, [backendUser, leaderboardCohortId, trainingApi]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLocalError(null);
    setAuthSubmitting(true);
    try {
      if (authMode === 'login') {
        await loginLab({ email: authEmail, password: authPassword }.email, authPassword);
      } else if (authMode === 'register') {
        await registerLab(authEmail, authPassword, authDisplayName);
      } else {
        await bootstrapLabAdmin(authEmail, authPassword, authDisplayName, authPasscode || undefined);
      }
      setAuthPassword('');
      setAuthPasscode('');
    } catch (err) {
      setAuthLocalError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleStartBatchSession = async () => {
    if (!selectedRecipeId) return;
    setStartingSession(true);
    setSessionFeedback(null);
    try {
      const started = await trainingApi.startSession({
        recipeId: selectedRecipeId,
        mode: sessionMode,
        scaleFactor,
        substitutions: Object.keys(substitutions).length > 0 ? substitutions : undefined,
        lessonId: selectedLessonId || null,
        cohortId: selectedCohortId || null,
      });
      setLiveFeed([]);
      setActiveSessionId(started.session.id);
      setShowNewBatchForm(false);
      await fetchActiveSessionDetails(started.session.id);
      const sesRes = await trainingApi.listSessions({ pageSize: 25 });
      setSessions(sesRes.items);
      setSessionsTotal(sesRes.meta?.total ?? sesRes.items.length);
      setSessionFeedback({
        kind: 'success',
        text: t('labBatchStartedNotice'),
      });
    } catch (err) {
      setSessionFeedback({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to start training session.',
      });
    } finally {
      setStartingSession(false);
    }
  };

  const handleVerifyScaling = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDetails) return;
    setSessionBusy(true);
    setSessionFeedback(null);
    try {
      const ingredients = Object.entries(scalingInputs).map(([ingredientId, grams]) => ({
        ingredientId,
        grams: Number(grams) || 0,
      }));
      const res = await trainingApi.submitScalingCheck(activeDetails.session.id, {
        expectedVersion: activeDetails.session.version,
        ingredients,
      });
      await fetchActiveSessionDetails(activeDetails.session.id);
      setSessionFeedback({
        kind: res.valid ? 'success' : 'error',
        text: res.valid
          ? t('labScalingPassed')
          : res.mistake?.summary || t('labScalingFailed'),
      });
    } catch (err) {
      setSessionFeedback({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Scaling verification failed.',
      });
    } finally {
      setSessionBusy(false);
    }
  };

  const handlePerformAction = async (actionType: string) => {
    if (!activeDetails) return;
    setSessionBusy(true);
    setSessionFeedback(null);
    try {
      await trainingApi.performAction(activeDetails.session.id, {
        expectedVersion: activeDetails.session.version,
        actionType,
      });
      await fetchActiveSessionDetails(activeDetails.session.id);
      setSessionFeedback({
        kind: 'success',
        text: `${t('labActionRecorded')}: ${formatActionLabel(actionType)}`,
      });
    } catch (err) {
      setSessionFeedback({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to record action.',
      });
    } finally {
      setSessionBusy(false);
    }
  };

  const handleUpdateEnvironment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDetails) return;
    setSessionBusy(true);
    setSessionFeedback(null);
    try {
      const res = await trainingApi.updateEnvironment(activeDetails.session.id, {
        expectedVersion: activeDetails.session.version,
        ...envDraft,
      });
      await fetchActiveSessionDetails(activeDetails.session.id);
      if (res.mistakes.length > 0) {
        setSessionFeedback({
          kind: 'error',
          text: res.mistakes.map((m) => m.summary).join(' '),
        });
      } else {
        setSessionFeedback({
          kind: 'success',
          text: t('labTelemetryUpdated'),
        });
      }
    } catch (err) {
      setSessionFeedback({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Failed to update telemetry.',
      });
    } finally {
      setSessionBusy(false);
    }
  };

  const handleTransitionStage = async (targetStage: BatchStage, forceSkipChecks = false) => {
    if (!activeDetails) return;
    setSessionBusy(true);
    setSessionFeedback(null);
    try {
      const res = await trainingApi.transitionStage(activeDetails.session.id, {
        expectedVersion: activeDetails.session.version,
        targetStage,
        forceSkipChecks,
      });
      await fetchActiveSessionDetails(activeDetails.session.id);
      if (res.evaluation) {
        void trainingApi.getMyProgress().then(setReadiness).catch(() => {});
      }
      setSessionFeedback({
        kind: res.mistakes.length > 0 ? 'error' : 'success',
        text:
          res.mistakes.length > 0
            ? `${formatStageLabel(targetStage)}: ${res.mistakes.map((m) => m.code).join(', ')}`
            : `${t('labStageAdvanced')}: ${formatStageLabel(targetStage)}`,
      });
    } catch (err) {
      setSessionFeedback({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Stage transition blocked.',
      });
    } finally {
      setSessionBusy(false);
    }
  };

  const handleCreateCohort = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsoleMsg(null);
    try {
      const created = await trainingApi.createCohort({
        name: newCohortName,
        code: newCohortCode,
        startDate: newCohortStart,
        endDate: newCohortEnd,
      });
      setCohorts((prev) => [created, ...prev]);
      setLeaderboardCohortId(created.id);
      setEnrollCohortId(created.id);
      setNewCohortName('');
      setNewCohortCode('');
      setConsoleMsg({ kind: 'success', text: `Cohort ${created.code} created.` });
    } catch (err) {
      setConsoleMsg({ kind: 'error', text: err instanceof Error ? err.message : 'Failed to create cohort.' });
    }
  };

  const handleInjectFault = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faultSessionId) return;
    setConsoleMsg(null);
    try {
      await trainingApi.injectFault(faultSessionId, {
        code: faultCode,
        description: faultDesc,
        environmentDelta: { ovenDeckTempC: Number(faultOvenDelta) || 0 },
        mitigatedByAction: faultMitigationAction || undefined,
      });
      setConsoleMsg({ kind: 'success', text: `Fault ${faultCode} injected into ${faultSessionId}.` });
      if (activeSessionId === faultSessionId) {
        await fetchActiveSessionDetails(faultSessionId);
      }
      const auditRes = await trainingApi.listAuditLogs({ pageSize: 20 });
      setAuditLogs(auditRes.items);
    } catch (err) {
      setConsoleMsg({ kind: 'error', text: err instanceof Error ? err.message : 'Fault injection failed.' });
    }
  };

  const handleOverrideScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideSessionId) return;
    setConsoleMsg(null);
    try {
      await trainingApi.overrideEvaluation(overrideSessionId, {
        overrideScore: Number(overrideScore),
        notes: overrideNotes,
      });
      setConsoleMsg({ kind: 'success', text: `Score overridden to ${overrideScore}/100.` });
      if (activeSessionId === overrideSessionId) {
        await fetchActiveSessionDetails(overrideSessionId);
      }
      const auditRes = await trainingApi.listAuditLogs({ pageSize: 20 });
      setAuditLogs(auditRes.items);
    } catch (err) {
      setConsoleMsg({ kind: 'error', text: err instanceof Error ? err.message : 'Score override failed.' });
    }
  };

  const handleEnrollTrainee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollCohortId || !enrollTraineeId) return;
    setConsoleMsg(null);
    try {
      await trainingApi.enrollTrainee(enrollCohortId, enrollTraineeId);
      setConsoleMsg({ kind: 'success', text: `Enrolled ${enrollTraineeId} into cohort.` });
      setEnrollTraineeId('');
      if (leaderboardCohortId === enrollCohortId) {
        const lb = await trainingApi.getCohortLeaderboard(enrollCohortId);
        setLeaderboardData(lb);
      }
    } catch (err) {
      setConsoleMsg({ kind: 'error', text: err instanceof Error ? err.message : 'Enrollment failed.' });
    }
  };

  const handleAdminCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsoleMsg(null);
    try {
      const created = await trainingApi.adminCreateUser({
        email: adminUserEmail,
        password: adminUserPassword,
        displayName: adminUserDisplayName,
        role: adminUserRole,
      });
      setConsoleMsg({ kind: 'success', text: `Created ${created.role} account (${created.id}).` });
      setAdminUserEmail('');
      setAdminUserPassword('');
      setAdminUserDisplayName('');
      const auditRes = await trainingApi.listAuditLogs({ pageSize: 20 });
      setAuditLogs(auditRes.items);
    } catch (err) {
      setConsoleMsg({ kind: 'error', text: err instanceof Error ? err.message : 'User creation failed.' });
    }
  };

  // === UNAUTHENTICATED VIEW ===
  if (!backendUser) {
    return (
      <div className="space-y-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" />
              {t('labEyebrow')}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {t('labTitle')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('labSubtitle')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-md">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  {t('labFeatScaling')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {t('labFeatScalingDesc')}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-md">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  {t('labFeatRealtime')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {t('labFeatRealtimeDesc')}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-md">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  {t('labFeatMistakes')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {t('labFeatMistakesDesc')}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-md">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  {t('labFeatCohorts')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {t('labFeatCohortsDesc')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-4">
            {isDemoMode && !firebaseUser && (
              <div className="p-3.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 space-y-1.5">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  {t('demoLabIsolationTitle')}
                </p>
                <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                  {t('demoLabIsolationDesc')}
                </p>
              </div>
            )}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-slate-900 p-1 rounded-md">
                {(
                  [
                    { id: 'login', label: t('labAuthSignInTab') },
                    { id: 'register', label: t('labAuthRegisterTab') },
                    { id: 'bootstrap', label: t('labAuthBootstrapTab') },
                  ] as { id: AuthPanelMode; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(tab.id);
                      setAuthLocalError(null);
                    }}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      authMode === tab.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
            </div>

            {(authLocalError || backendError) && (
              <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 rounded-md text-xs text-red-700 dark:text-red-300">
                {authLocalError || backendError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode !== 'login' && (
                <label className="block">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('operatorNameLabel')}
                  </span>
                  <input
                    required
                    minLength={1}
                    maxLength={100}
                    value={authDisplayName}
                    onChange={(e) => setAuthDisplayName(e.target.value)}
                    placeholder="Chef Selamawit Bekele"
                    className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-sm"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('labEmailLabel')}
                </span>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="trainee@bakery.academy"
                  className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('labPasswordLabel')}
                </span>
                <input
                  type="password"
                  required
                  minLength={authMode === 'login' ? 1 : 8}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder={authMode === 'login' ? '••••••••' : 'Minimum 8 characters'}
                  className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-sm"
                />
              </label>

              {authMode === 'bootstrap' && (
                <label className="block">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('labPasscodeOptionalLabel')}
                  </span>
                  <input
                    type="password"
                    value={authPasscode}
                    onChange={(e) => setAuthPasscode(e.target.value)}
                    placeholder="Optional if first admin claim"
                    className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-sm"
                  />
                </label>
              )}

              <button
                type="submit"
                disabled={authSubmitting || backendLoading}
                className="w-full py-2.5 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-white transition-colors"
              >
                {authSubmitting || backendLoading
                  ? t('saving')
                  : authMode === 'login'
                    ? t('labAuthSignInBtn')
                    : authMode === 'register'
                      ? t('labAuthRegisterBtn')
                      : t('labAuthBootstrapBtn')}
              </button>
            </form>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2">
              {firebaseUser ? (
                <button
                  type="button"
                  onClick={() => void refreshBackendSession()}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-md hover:bg-amber-100 dark:hover:bg-amber-900/50"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t('labSyncGoogleSession')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openAuthModal({
                      mode: 'signin',
                      redirectTarget: { section: 'training-lab' },
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {t('continueWithGoogle')}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const isStaff = backendUser.role === 'instructor' || backendUser.role === 'admin';
  const nextStage = activeDetails ? NEXT_STAGE_MAP[activeDetails.session.currentStage] : undefined;
  const isTerminal =
    activeDetails?.session.currentStage === 'COMPLETED' ||
    activeDetails?.session.currentStage === 'ABORTED';

  return (
    <div className="space-y-6">
      {/* Authenticated Lab Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 shrink-0" />
            {t('labEyebrow')}
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            {t('labTitle')}
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-sans font-medium text-slate-800 dark:text-slate-200">
              {backendUser.displayName}
            </span>
            <span>·</span>
            <span className="uppercase">{backendUser.role}</span>
            <span>·</span>
            <span>ID: {backendUser.id}</span>
            {readiness && (
              <>
                <span>·</span>
                <span className="text-amber-800 dark:text-amber-400 font-semibold">
                  {t('labReadinessLabel')}: {readiness.readinessPct}% ({readiness.completedLessons}/{readiness.totalLessons})
                </span>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void loadWorkspaceBootstrap()}
            disabled={loadingWorkspace}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingWorkspace ? 'animate-spin' : ''}`} />
            {t('labRefresh')}
          </button>

          {backendAuthSource === 'lab' && (
            <button
              type="button"
              onClick={signOutLab}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 rtl:rotate-180" />
              {t('labSignOutBtn')}
            </button>
          )}
        </div>
      </section>

      {globalError && (
        <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 rounded-md text-xs text-red-700 dark:text-red-300">
          {globalError}
        </div>
      )}

      {/* Lab Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit">
        {(
          [
            { id: 'workbench', label: t('labTabWorkbench'), icon: Flame },
            { id: 'history', label: `${t('labTabHistory')} (${sessionsTotal})`, icon: History },
            { id: 'curriculum', label: t('labTabCurriculum'), icon: BookOpen },
            ...(isStaff ? [{ id: 'instructor' as LabTab, label: t('labTabInstructor'), icon: Shield }] : []),
          ] as { id: LabTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* === TAB 1: WORKBENCH === */}
      {activeTab === 'workbench' && (
        <div className="space-y-6">
          {/* Batch Configurator / Master Formula Scaling Engine */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-amber-800 dark:text-amber-400" />
                  {t('labScalingWorkbenchTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('labScalingWorkbenchDesc')}
                </p>
              </div>
              {activeDetails && (
                <button
                  type="button"
                  onClick={() => setShowNewBatchForm((v) => !v)}
                  className="text-xs font-medium text-amber-800 dark:text-amber-400 hover:underline self-start sm:self-auto"
                >
                  {showNewBatchForm ? t('labHideSetup') : t('labNewBatchSetup')}
                </button>
              )}
            </div>

            {showNewBatchForm && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Controls */}
                <div className="lg:col-span-5 space-y-4">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t('labSelectFormulaLabel')}
                    </span>
                    <select
                      value={selectedRecipeId}
                      onChange={(e) => {
                        setSelectedRecipeId(e.target.value);
                        setSubstitutions({});
                      }}
                      className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-2 text-sm"
                    >
                      {recipes.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} ({r.difficulty} · {r.targetHydrationPct}% hyd)
                        </option>
                      ))}
                    </select>
                  </label>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {t('labBatchScaleLabel')}
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-amber-800 dark:text-amber-400">
                        {scaleFactor}x
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0.5}
                        max={20}
                        step={0.5}
                        value={Math.min(20, scaleFactor)}
                        onChange={(e) => setScaleFactor(Number(e.target.value))}
                        className="flex-1 accent-amber-600"
                      />
                      <input
                        type="number"
                        min={0.25}
                        max={50}
                        step={0.25}
                        value={scaleFactor}
                        onChange={(e) =>
                          setScaleFactor(Math.max(0.25, Math.min(50, Number(e.target.value) || 1)))
                        }
                        className="w-20 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-sm font-mono tabular-nums"
                      />
                    </div>
                  </div>

                  {selectedRecipe && selectedRecipe.substitutions.length > 0 && (
                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t('labSubstitutionsLabel')}
                      </span>
                      <div className="space-y-1.5">
                        {selectedRecipe.substitutions.map((rule) => {
                          const active = substitutions[rule.fromIngredientId] === rule.toIngredientName;
                          return (
                            <label
                              key={`${rule.fromIngredientId}-${rule.toIngredientName}`}
                              className="flex items-start gap-2.5 p-2.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={active}
                                onChange={(e) => {
                                  setSubstitutions((prev) => {
                                    const next = { ...prev };
                                    if (e.target.checked) {
                                      next[rule.fromIngredientId] = rule.toIngredientName;
                                    } else {
                                      delete next[rule.fromIngredientId];
                                    }
                                    return next;
                                  });
                                }}
                                className="mt-0.5 accent-amber-600"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                                  → {rule.toIngredientName} (×{rule.weightMultiplier})
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {rule.note}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t('labModeLabel')}
                      </span>
                      <select
                        value={sessionMode}
                        onChange={(e) => setSessionMode(e.target.value as SessionMode)}
                        className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
                      >
                        <option value="guided_practice">{t('labModeGuided')}</option>
                        <option value="exam_assessment">{t('labModeExam')}</option>
                        <option value="fault_injection_lab">{t('labModeFault')}</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t('labLessonOptionalLabel')}
                      </span>
                      <select
                        value={selectedLessonId}
                        onChange={(e) => setSelectedLessonId(e.target.value)}
                        className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
                      >
                        <option value="">{t('labNoLinkedLesson')}</option>
                        {allLessons.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {cohorts.length > 0 && (
                    <label className="block">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t('labCohortOptionalLabel')}
                      </span>
                      <select
                        value={selectedCohortId}
                        onChange={(e) => setSelectedCohortId(e.target.value)}
                        className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
                      >
                        <option value="">{t('labSoloPractice')}</option>
                        {cohorts.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.code} · {c.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleStartBatchSession()}
                    disabled={startingSession || !selectedRecipeId}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-white transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {startingSession ? t('saving') : t('labStartSimulationBtn')}
                  </button>
                </div>

                {/* Right: Scaled Formula Preview Table */}
                <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {scaledPreview?.recipeTitle || selectedRecipe?.title || '—'}
                    </span>
                    {scaledPreview && (
                      <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {scaledPreview.totalBatchGrams.toLocaleString()}g ·{' '}
                        {scaledPreview.hydrationPct}% {t('labHydrationShort')} ·{' '}
                        {scaledPreview.targetPortions} {selectedRecipe?.portionName || 'units'}
                        {scalingBusy ? ' · …' : ''}
                      </span>
                    )}
                  </div>

                  {scaledPreview && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-start">
                        <thead className="bg-slate-50/70 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                          <tr>
                            <th className="py-2 px-3 text-start font-medium">{t('colIngredient')}</th>
                            <th className="py-2 px-3 text-end font-medium">{t('labColBase')}</th>
                            <th className="py-2 px-3 text-end font-medium">{t('labColScaled')}</th>
                            <th className="py-2 px-3 text-end font-medium">{t('labColBakersPct')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {scaledPreview.ingredients.map((line) => (
                            <tr key={line.ingredientId}>
                              <td className="py-2 px-3 text-slate-900 dark:text-slate-100">
                                <span className="font-medium">{line.name}</span>
                                {line.substitutionNote && (
                                  <span className="block text-[11px] text-amber-700 dark:text-amber-400">
                                    {line.substitutionNote}
                                  </span>
                                )}
                              </td>
                              <td className="py-2 px-3 text-end font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                {line.baseGrams}g
                              </td>
                              <td className="py-2 px-3 text-end font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                                {line.scaledGrams}g
                              </td>
                              <td className="py-2 px-3 text-end font-mono tabular-nums text-amber-800 dark:text-amber-400">
                                {line.bakersPct}%
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {scaledPreview && scaledPreview.warnings.length > 0 && (
                    <div className="px-4 py-2.5 bg-amber-50 dark:bg-amber-950/40 border-t border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300 space-y-1">
                      {scaledPreview.warnings.map((w, idx) => (
                        <p key={idx}>▲ {w}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Active Batch Simulation Console */}
          {activeDetails && (
            <section className="space-y-6">
              {sessionFeedback && (
                <div
                  className={`p-3.5 rounded-md border text-xs flex items-center gap-2 ${
                    sessionFeedback.kind === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-900 text-red-800 dark:text-red-300'
                  }`}
                >
                  {sessionFeedback.kind === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{sessionFeedback.text}</span>
                </div>
              )}

              {/* Session Status & 8-Stage Pipeline */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {activeDetails.session.id} · v{activeDetails.session.version} · {activeDetails.session.scaleFactor}x ·{' '}
                      {activeDetails.session.mode.replaceAll('_', ' ')}
                    </p>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {activeRecipe?.title || activeDetails.session.recipeId}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium ${
                        wsStatus === 'connected'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : wsStatus === 'reconnecting' || wsStatus === 'connecting'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          wsStatus === 'connected'
                            ? 'bg-emerald-500'
                            : wsStatus === 'reconnecting' || wsStatus === 'connecting'
                              ? 'bg-amber-500'
                              : 'bg-slate-400'
                        }`}
                      />
                      WS {wsStatus.toUpperCase()}
                    </span>

                    <button
                      type="button"
                      onClick={() => void trainingApi.tickTimers(activeDetails.session.id).then((progress) => setActiveDetails((prev) => (prev ? { ...prev, progress } : prev)))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {t('labSyncTimer')}
                    </button>

                    {!isTerminal && (
                      <button
                        type="button"
                        disabled={sessionBusy}
                        onClick={() => void handleTransitionStage('ABORTED', true)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded hover:bg-red-100 dark:hover:bg-red-900/50"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        {t('labAbortBatch')}
                      </button>
                    )}
                  </div>
                </div>

                {/* Stage Stepper */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-1.5">
                  {PIPELINE_STAGES.map((stage, idx) => {
                    const currentIdx = PIPELINE_STAGES.indexOf(activeDetails.session.currentStage as Exclude<BatchStage, 'ABORTED'>);
                    const isCurrent = activeDetails.session.currentStage === stage;
                    const isDone =
                      activeDetails.session.currentStage === 'COMPLETED' ||
                      (currentIdx >= 0 && idx < currentIdx);
                    return (
                      <div
                        key={stage}
                        className={`px-2.5 py-2 rounded border text-[11px] font-medium truncate ${
                          isCurrent
                            ? 'bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-100 dark:text-slate-900'
                            : isDone
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                        title={formatStageLabel(stage)}
                      >
                        <span className="font-mono me-1">{idx + 1}.</span>
                        {formatStageLabel(stage)}
                      </div>
                    );
                  })}
                </div>

                {activeDetails.session.currentStage === 'ABORTED' && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-md text-xs text-red-700 dark:text-red-300 font-medium">
                    ● ABORTED — {t('labAbortedBanner')}
                  </div>
                )}

                {/* Non-Terminal Active Stage Controls */}
                {!isTerminal && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                    {/* Left: Kinetics, SOP Actions & Scaling Check */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {formatStageLabel(activeDetails.session.currentStage)}
                          </span>
                          <span
                            className={`text-xs font-mono font-semibold ${
                              activeDetails.progress.status === 'in_window'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : activeDetails.progress.status === 'early'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-red-700 dark:text-red-400'
                            }`}
                          >
                            ● {activeDetails.progress.status.replace('_', ' ').toUpperCase()} ·{' '}
                            {activeDetails.progress.effectiveMinutes}/{activeDetails.progress.targetDurationMinutes}m (×
                            {activeDetails.progress.rateMultiplier})
                          </span>
                        </div>

                        <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-600 dark:bg-amber-400 transition-all"
                            style={{
                              width: `${Math.min(100, Math.max(4, Math.round(activeDetails.progress.progressFraction * 100)))}%`,
                            }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          <span>
                            {t('labElapsedLabel')}: {activeDetails.progress.elapsedMinutes}m
                          </span>
                          <span>
                            {t('labWindowLabel')}: {activeDetails.progress.minDurationMinutes}–{activeDetails.progress.maxDurationMinutes}m
                          </span>
                        </div>

                        {activeStageSpec && (
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200 dark:border-slate-800">
                            {activeStageSpec.sopSummary}
                          </p>
                        )}
                      </div>

                      {/* Scaling Verification Form in Mise en Place */}
                      {activeDetails.session.currentStage === 'MISE_EN_PLACE' && !activeDetails.session.scalingVerified && (
                        <form
                          onSubmit={handleVerifyScaling}
                          className="p-4 border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 rounded-md space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {t('labVerifyScalingTitle')}
                            </p>
                            <span className="text-[11px] font-mono text-amber-800 dark:text-amber-400">
                              {activeDetails.session.scaleFactor}x
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {Object.entries(scalingInputs).map(([ingId, grams]) => {
                              const ingName =
                                activeRecipe?.ingredients.find((i) => i.id === ingId)?.name || ingId;
                              return (
                                <label key={ingId} className="block">
                                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                                    {ingName} (g)
                                  </span>
                                  <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    value={grams}
                                    onChange={(e) =>
                                      setScalingInputs((prev) => ({
                                        ...prev,
                                        [ingId]: Number(e.target.value),
                                      }))
                                    }
                                    className="mt-0.5 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                                  />
                                </label>
                              );
                            })}
                          </div>
                          <button
                            type="submit"
                            disabled={sessionBusy}
                            className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-white transition-colors"
                          >
                            {t('labVerifyScalingBtn')}
                          </button>
                        </form>
                      )}

                      {/* Required Stage Actions + Unmitigated Fault Actions */}
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {t('labStageActionsHeading')}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {(activeStageSpec?.requiredActions || []).map((action) => {
                            const done = activeDetails.session.actionsCompletedInStage.includes(action);
                            return (
                              <button
                                key={action}
                                type="button"
                                disabled={sessionBusy || done}
                                onClick={() => void handlePerformAction(action)}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                                  done
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-amber-400'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {formatActionLabel(action)}
                              </button>
                            );
                          })}

                          {activeDetails.session.injectedFaults
                            .filter((f) => !f.mitigated && f.mitigatedByAction)
                            .map((f) => (
                              <button
                                key={f.id}
                                type="button"
                                disabled={sessionBusy}
                                onClick={() => void handlePerformAction(f.mitigatedByAction!)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-amber-400 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60"
                              >
                                <Wrench className="w-3.5 h-3.5" />
                                {t('labMitigatePrefix')}: {formatActionLabel(f.mitigatedByAction!)}
                              </button>
                            ))}
                        </div>
                      </div>

                      {/* Advance Stage Controls */}
                      {nextStage && (
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            disabled={sessionBusy}
                            onClick={() => void handleTransitionStage(nextStage, false)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-white transition-colors"
                          >
                            {t('labAdvanceTo')} {formatStageLabel(nextStage)}
                            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                          </button>

                          {activeDetails.progress.pendingRequiredActions.length > 0 && (
                            <button
                              type="button"
                              disabled={sessionBusy}
                              onClick={() => void handleTransitionStage(nextStage, true)}
                              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 rounded-md hover:bg-amber-50 dark:hover:bg-amber-950/40"
                            >
                              {t('labForceAdvanceSkip')}
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right: Environment Telemetry Controls */}
                    <form
                      onSubmit={handleUpdateEnvironment}
                      className="lg:col-span-5 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          <Thermometer className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                          {t('labEnvTelemetryHeading')}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <label className="block">
                          <span className="text-[11px] text-slate-600 dark:text-slate-400">
                            {t('labEnvAmbient')} (°C)
                          </span>
                          <input
                            type="number"
                            step="0.5"
                            value={envDraft.ambientTempC}
                            onChange={(e) => setEnvDraft((p) => ({ ...p, ambientTempC: Number(e.target.value) }))}
                            className="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[11px] text-slate-600 dark:text-slate-400">
                            {t('labEnvDough')} (°C)
                          </span>
                          <input
                            type="number"
                            step="0.5"
                            value={envDraft.doughTempC}
                            onChange={(e) => setEnvDraft((p) => ({ ...p, doughTempC: Number(e.target.value) }))}
                            className="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[11px] text-slate-600 dark:text-slate-400">
                            {t('labEnvHumidity')} (%)
                          </span>
                          <input
                            type="number"
                            step="1"
                            min="10"
                            max="100"
                            value={envDraft.humidityPct}
                            onChange={(e) => setEnvDraft((p) => ({ ...p, humidityPct: Number(e.target.value) }))}
                            className="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[11px] text-slate-600 dark:text-slate-400">
                            {t('labEnvOvenDeck')} (°C)
                          </span>
                          <input
                            type="number"
                            step="1"
                            value={envDraft.ovenDeckTempC}
                            onChange={(e) => setEnvDraft((p) => ({ ...p, ovenDeckTempC: Number(e.target.value) }))}
                            className="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono tabular-nums"
                          />
                        </label>
                        <label className="block col-span-2">
                          <span className="text-[11px] text-slate-600 dark:text-slate-400">
                            {t('labEnvStarter')} ({envDraft.starterActivity}×)
                          </span>
                          <input
                            type="range"
                            min="0.3"
                            max="1.8"
                            step="0.1"
                            value={envDraft.starterActivity}
                            onChange={(e) => setEnvDraft((p) => ({ ...p, starterActivity: Number(e.target.value) }))}
                            className="mt-1 w-full accent-amber-600"
                          />
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={sessionBusy}
                        className="w-full py-2 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        {t('labApplyTelemetryBtn')}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Evaluation Report (When Terminal) */}
              {activeDetails.evaluation && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <p className="text-xs font-medium text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        {t('labEvalHeading')}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
                        {activeDetails.evaluation.passed ? `✓ ${t('labEvalPassed')}` : `✕ ${t('labEvalNeedsWork')}`}
                      </h3>
                    </div>
                    <div className="text-end">
                      <p className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                        {activeDetails.evaluation.finalScore}/100
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {t('labEvalAutomated')}: {activeDetails.evaluation.automatedScore}/100
                        {activeDetails.evaluation.instructorOverrideScore !== null &&
                          ` · ${t('labEvalOverride')}: ${activeDetails.evaluation.instructorOverrideScore}/100`}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {(
                      [
                        { label: t('labCompScaling'), val: activeDetails.evaluation.competencies.scalingAndFormulation },
                        { label: t('labCompThermal'), val: activeDetails.evaluation.competencies.thermalAndHydration },
                        { label: t('labCompFerment'), val: activeDetails.evaluation.competencies.fermentationAndGluten },
                        { label: t('labCompBake'), val: activeDetails.evaluation.competencies.bakingAndCrust },
                        { label: t('labCompSop'), val: activeDetails.evaluation.competencies.sopDisciplineAndTiming },
                      ] as { label: string; val: number }[]
                    ).map((c) => (
                      <div
                        key={c.label}
                        className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md"
                      >
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{c.label}</p>
                        <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                          {c.val}%
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {t('labRecommendationsHeading')}
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {activeDetails.evaluation.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-amber-700 dark:text-amber-400 shrink-0 rtl:rotate-180" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                    {activeDetails.evaluation.instructorNotes && (
                      <p className="text-xs text-amber-800 dark:text-amber-300 pt-2">
                        {t('labInstructorNotesPrefix')}: {activeDetails.evaluation.instructorNotes}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Mistakes & Live Event Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    {t('labMistakesHeading')} ({activeDetails.mistakes.length})
                  </h3>
                  {activeDetails.mistakes.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('labNoMistakesYet')}</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeDetails.mistakes.map((m) => (
                        <div key={m.id} className="py-2.5 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-semibold text-red-700 dark:text-red-400">
                              {m.code} · {m.severity.toUpperCase()}
                            </span>
                            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                              -{m.pointsDeducted} pts
                            </span>
                          </div>
                          <p className="text-xs text-slate-800 dark:text-slate-200">{m.summary}</p>
                          <p className="text-[11px] text-amber-800 dark:text-amber-400">
                            {arrowChar} {m.remediation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    {t('labRealtimeStreamHeading')} ({liveFeed.length})
                  </h3>
                  {liveFeed.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('labNoEventsYet')}</p>
                  ) : (
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {liveFeed.map((evt) => (
                        <div key={evt.eventId} className="py-2 text-xs">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{evt.type}</span>
                            <span>{new Date(evt.timestamp).toLocaleTimeString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {/* === TAB 2: SESSION HISTORY === */}
      {activeTab === 'history' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('labHistoryHeading')}
            </h2>
            <select
              value={stageFilter}
              onChange={(e) => {
                const next = e.target.value;
                setStageFilter(next);
                void trainingApi
                  .listSessions({ pageSize: 25, stage: next || undefined })
                  .then((res) => {
                    setSessions(res.items);
                    setSessionsTotal(res.meta?.total ?? res.items.length);
                  });
              }}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
            >
              <option value="">{t('labAllStages')}</option>
              {[...PIPELINE_STAGES, 'ABORTED'].map((st) => (
                <option key={st} value={st}>
                  {formatStageLabel(st as BatchStage)}
                </option>
              ))}
            </select>
          </div>

          {sessions.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4">{t('labNoSessionsYet')}</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {sessions.map((ses) => {
                const rec = recipes.find((r) => r.id === ses.recipeId);
                return (
                  <div
                    key={ses.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {rec?.title || ses.recipeId} ·{' '}
                        <span className="font-mono text-xs text-amber-800 dark:text-amber-400">
                          {ses.scaleFactor}x
                        </span>
                      </p>
                      <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {ses.id} · {formatStageLabel(ses.currentStage)} · {new Date(ses.startedAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSessionId(ses.id);
                        setShowNewBatchForm(false);
                        setActiveTab('workbench');
                        void fetchActiveSessionDetails(ses.id);
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-700 self-start sm:self-auto"
                    >
                      {t('labOpenSessionBtn')} {arrowChar}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* === TAB 3: CURRICULUM & COHORTS === */}
      {activeTab === 'curriculum' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('labCurriculumHeading')}
              </h2>
              {readiness && (
                <span className="text-xs font-mono tabular-nums text-amber-800 dark:text-amber-400 font-semibold">
                  {readiness.readinessPct}% · {readiness.readyForExam ? t('labExamReady') : t('labInProgress')}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {curriculum.map((mod) => (
                <div
                  key={mod.id}
                  className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden"
                >
                  <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    <p className="text-xs font-mono text-amber-800 dark:text-amber-400">{mod.competencyArea}</p>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{mod.title}</h3>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {mod.lessons.map((lesson) => {
                      const prog = readiness?.progress.find((p) => p.lessonId === lesson.id);
                      return (
                        <div
                          key={lesson.id}
                          className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {prog?.completed ? '✓ ' : ''}
                              {lesson.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {lesson.summary} ·{' '}
                              <span className="font-mono tabular-nums">
                                {t('labPassingLabel')}: {lesson.passingScore}%
                                {prog ? ` · Best: ${prog.bestScore}% (${prog.attempts}×)` : ''}
                              </span>
                            </p>
                          </div>
                          {lesson.recipeId && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedRecipeId(lesson.recipeId!);
                                setSelectedLessonId(lesson.id);
                                setShowNewBatchForm(true);
                                setActiveTab('workbench');
                              }}
                              className="px-2.5 py-1.5 text-xs font-medium text-amber-800 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded whitespace-nowrap self-start sm:self-auto"
                            >
                              {t('labPracticeLessonBtn')}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  {t('labLeaderboardHeading')}
                </h2>
              </div>

              {cohorts.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('labNoCohortsMsg')}
                </p>
              ) : (
                <>
                  <select
                    value={leaderboardCohortId}
                    onChange={(e) => setLeaderboardCohortId(e.target.value)}
                    className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
                  >
                    {cohorts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} · {c.name}
                      </option>
                    ))}
                  </select>

                  {leaderboardData && leaderboardData.standings.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t('labNoLeaderboardRows')}
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {(leaderboardData?.standings || []).map((row, idx) => (
                        <div key={row.traineeId} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                              <span className="font-mono text-amber-800 dark:text-amber-400 me-1.5">
                                #{idx + 1}
                              </span>
                              {row.displayName}
                            </p>
                            <p className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                              {row.completedLessons} lessons · {row.sessionsCompleted} sessions
                            </p>
                          </div>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                            {row.avgScore}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {isStaff && (
              <form
                onSubmit={handleCreateCohort}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t('labCreateCohortHeading')}
                </h3>
                <input
                  required
                  value={newCohortName}
                  onChange={(e) => setNewCohortName(e.target.value)}
                  placeholder="Cohort 2026-B: Master Viennoiserie"
                  className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    required
                    value={newCohortCode}
                    onChange={(e) => setNewCohortCode(e.target.value)}
                    placeholder="CMPC-26B"
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono uppercase"
                  />
                  <input
                    type="date"
                    required
                    value={newCohortStart}
                    onChange={(e) => setNewCohortStart(e.target.value)}
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2 py-1.5 text-xs font-mono"
                  />
                  <input
                    type="date"
                    required
                    value={newCohortEnd}
                    onChange={(e) => setNewCohortEnd(e.target.value)}
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2 py-1.5 text-xs font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
                >
                  {t('labCreateCohortBtn')}
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {/* === TAB 4: INSTRUCTOR & ADMIN CONSOLE === */}
      {activeTab === 'instructor' && isStaff && (
        <div className="space-y-6">
          {consoleMsg && (
            <div
              className={`p-3 rounded-md border text-xs ${
                consoleMsg.kind === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-900 text-red-800 dark:text-red-300'
              }`}
            >
              {consoleMsg.text}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fault Injection */}
            <form
              onSubmit={handleInjectFault}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                {t('labInjectFaultHeading')}
              </h3>
              <input
                required
                value={faultSessionId}
                onChange={(e) => setFaultSessionId(e.target.value)}
                placeholder="Session ID (ses_...)"
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={faultCode}
                  onChange={(e) => setFaultCode(e.target.value)}
                  placeholder="OVEN_ELEMENT_DRIFT"
                  className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono"
                />
                <input
                  type="number"
                  value={faultOvenDelta}
                  onChange={(e) => setFaultOvenDelta(Number(e.target.value))}
                  placeholder="Oven Delta (°C)"
                  className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono tabular-nums"
                />
              </div>
              <input
                required
                value={faultDesc}
                onChange={(e) => setFaultDesc(e.target.value)}
                placeholder="Fault description"
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
              />
              <input
                value={faultMitigationAction}
                onChange={(e) => setFaultMitigationAction(e.target.value)}
                placeholder="Mitigated by action (e.g. recalibrate_deck)"
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
              >
                {t('labInjectFaultBtn')}
              </button>
            </form>

            {/* Score Override */}
            <form
              onSubmit={handleOverrideScore}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                {t('labOverrideHeading')}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={overrideSessionId}
                  onChange={(e) => setOverrideSessionId(e.target.value)}
                  placeholder="Session ID (ses_...)"
                  className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={overrideScore}
                  onChange={(e) => setOverrideScore(Number(e.target.value))}
                  className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono tabular-nums"
                />
              </div>
              <textarea
                required
                rows={3}
                value={overrideNotes}
                onChange={(e) => setOverrideNotes(e.target.value)}
                placeholder="Instructor rubric justification for score adjustment..."
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
              >
                {t('labApplyOverrideBtn')}
              </button>
            </form>

            {/* Enroll Trainee */}
            <form
              onSubmit={handleEnrollTrainee}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                {t('labEnrollHeading')}
              </h3>
              <select
                required
                value={enrollCohortId}
                onChange={(e) => setEnrollCohortId(e.target.value)}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
              >
                {cohorts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} · {c.name}
                  </option>
                ))}
              </select>
              <input
                required
                value={enrollTraineeId}
                onChange={(e) => setEnrollTraineeId(e.target.value)}
                placeholder="Trainee ID (usr_...)"
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-mono"
              />
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
              >
                {t('labEnrollBtn')}
              </button>
            </form>

            {/* Admin Account Provisioning */}
            {backendUser.role === 'admin' && (
              <form
                onSubmit={handleAdminCreateUser}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  {t('labAdminCreateUserHeading')}
                </h3>
                <input
                  required
                  value={adminUserDisplayName}
                  onChange={(e) => setAdminUserDisplayName(e.target.value)}
                  placeholder="Instructor Name"
                  className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
                />
                <input
                  type="email"
                  required
                  value={adminUserEmail}
                  onChange={(e) => setAdminUserEmail(e.target.value)}
                  placeholder="instructor@bakery.academy"
                  className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={adminUserPassword}
                    onChange={(e) => setAdminUserPassword(e.target.value)}
                    placeholder="Password (8+ chars)"
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs"
                  />
                  <select
                    value={adminUserRole}
                    onChange={(e) => setAdminUserRole(e.target.value as BackendUserRole)}
                    className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                  >
                    <option value="instructor">Instructor</option>
                    <option value="trainee">Trainee</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
                >
                  {t('labAdminCreateUserBtn')}
                </button>
              </form>
            )}
          </div>

          {/* Audit Logs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t('labAuditLogHeading')} ({auditLogs.length})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-2 px-2 text-start font-medium">Action</th>
                    <th className="py-2 px-2 text-start font-medium">Actor</th>
                    <th className="py-2 px-2 text-start font-medium">Entity</th>
                    <th className="py-2 px-2 text-end font-medium">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2 px-2 font-semibold text-slate-900 dark:text-slate-100">{log.action}</td>
                      <td className="py-2 px-2 text-slate-600 dark:text-slate-400">
                        {log.actorUserId} ({log.actorRole})
                      </td>
                      <td className="py-2 px-2 text-slate-600 dark:text-slate-400">
                        {log.entityType}:{log.entityId}
                      </td>
                      <td className="py-2 px-2 text-end text-slate-500 dark:text-slate-400">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
