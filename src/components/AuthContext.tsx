import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import {
  ChefRole,
  UserProfile,
  ensureUserProfile,
  mapFirebaseAuthError,
  signInOrSignUpWithGoogle,
  signOutFirebase,
  updateUserProfileDoc,
} from '../lib/authService';
import {
  DEMO_USER,
  DemoSandboxState,
  PrepListItem,
  clearDemoSession,
  isDemoSessionActive,
  loadDemoState,
  makeDemoId,
  resetDemoState,
  saveDemoState,
  setDemoSessionActive,
} from '../lib/demoStore';
import {
  CustomRecipeItem,
  ProductionLogItem,
  ProductionStatus,
  SensoryEvaluationItem,
  TemperatureLogItem,
  evaluateTemperatureStatus,
} from '../lib/kitchenRepository';
import {
  BackendPublicUser,
  TrainingApiClient,
  TrainingApiError,
} from '../lib/trainingApi';
import { getStoredLanguage, translateWithLang, useI18n } from '../i18n/I18nContext';

export type { ChefRole, UserProfile } from '../lib/authService';

export type AuthModalMode = 'signin' | 'signup';

export interface PendingAuthRedirect {
  section?: 'overview' | 'training-lab' | 'recipes' | 'manual' | 'cmpc' | 'operations' | 'calculators';
  recipeCategory?: string;
  recipeId?: string;
  favoritesOnly?: boolean;
  operationsTab?: 'production' | 'temperature' | 'sensory';
}

export interface OpenAuthModalOptions {
  mode?: AuthModalMode;
  reason?: string;
  redirectTarget?: PendingAuthRedirect;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  authBusy: boolean;
  authError: string | null;
  clearAuthError: () => void;
  isNewUserWelcome: boolean;
  dismissNewUserWelcome: () => void;

  // Unified auth state (true for verified Google user OR sandboxed Demo User)
  isDemoMode: boolean;
  isAuthenticated: boolean;
  demoState: DemoSandboxState;
  activeDisplayName: string;
  activeKitchenName: string;

  // Auth Modal & Redirects
  authModalOpen: boolean;
  authModalMode: AuthModalMode;
  authModalReason: string | null;
  pendingRedirect: PendingAuthRedirect | null;
  openAuthModal: (options?: OpenAuthModalOptions) => void;
  closeAuthModal: () => void;
  setAuthModalMode: (mode: AuthModalMode) => void;
  consumePendingRedirect: () => PendingAuthRedirect | null;

  // Auth Actions
  signInWithGoogle: () => Promise<boolean>;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
  resetDemoData: () => void;
  signOut: () => Promise<void>;
  updateProfileSettings: (updates: {
    displayName: string;
    kitchenName: string;
    role: ChefRole;
    targetFoodCostPct: number;
  }) => Promise<void>;

  // Strictly isolated local Demo CRUD helpers (never write to Firestore)
  upsertDemoBookmark: (recipeSlug: string, isFavorite: boolean, notes: string) => void;
  createDemoCustomRecipe: (
    input: Omit<CustomRecipeItem, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>
  ) => void;
  deleteDemoDocument: (
    collectionName: 'productionLogs' | 'temperatureLogs' | 'sensoryEvaluations' | 'customRecipes',
    id: string
  ) => void;
  createDemoProductionLog: (
    input: Omit<ProductionLogItem, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>
  ) => void;
  updateDemoProductionStatus: (
    id: string,
    nextStatus: ProductionStatus,
    actualYield: string,
    endTime: string,
    notes: string
  ) => void;
  createDemoTempLog: (
    input: Omit<TemperatureLogItem, 'id' | 'ownerId' | 'status' | 'createdAt' | 'updatedAt'>
  ) => void;
  createDemoSensory: (
    input: Omit<SensoryEvaluationItem, 'id' | 'ownerId' | 'overall' | 'createdAt' | 'updatedAt'>
  ) => void;
  toggleDemoMastery: (itemId: string) => void;
  resetDemoMastery: () => void;
  addDemoPrepItem: (label: string, quantity: string, category: PrepListItem['category']) => void;
  toggleDemoPrepItem: (id: string) => void;
  deleteDemoPrepItem: (id: string) => void;

  // Unified Bakery Training Backend Auth Bridge (in-memory only; never persisted in localStorage)
  backendUser: BackendPublicUser | null;
  backendAuthSource: 'firebase' | 'lab' | null;
  backendLoading: boolean;
  backendError: string | null;
  trainingApi: TrainingApiClient;
  loginLab: (email: string, password: string) => Promise<BackendPublicUser>;
  registerLab: (email: string, password: string, displayName: string) => Promise<BackendPublicUser>;
  bootstrapLabAdmin: (
    email: string,
    password: string,
    displayName: string,
    passcode?: string
  ) => Promise<BackendPublicUser>;
  signOutLab: () => void;
  refreshBackendSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { syncUserLanguage } = useI18n();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isNewUserWelcome, setIsNewUserWelcome] = useState(false);

  // Demo User sandbox state (strictly local, never written to Firestore or real auth)
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => isDemoSessionActive());
  const [demoState, setDemoState] = useState<DemoSandboxState>(() => loadDemoState());

  // Auth modal & intended route redirect
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signin');
  const [authModalReason, setAuthModalReason] = useState<string | null>(null);
  const [pendingRedirect, setPendingRedirect] = useState<PendingAuthRedirect | null>(null);

  // Strict in-memory token store (never localStorage/sessionStorage)
  const labTokenRef = useRef<string | null>(null);
  const firebaseUserRef = useRef<User | null>(null);
  const [backendUser, setBackendUser] = useState<BackendPublicUser | null>(null);
  const [backendAuthSource, setBackendAuthSource] = useState<'firebase' | 'lab' | null>(null);
  const [backendLoading, setBackendLoading] = useState(false);
  const [backendError, setBackendError] = useState<string | null>(null);

  const updateDemoState = useCallback((updater: (prev: DemoSandboxState) => DemoSandboxState) => {
    setDemoState((prev) => {
      const next = updater(prev);
      saveDemoState(next);
      return next;
    });
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);
  const dismissNewUserWelcome = useCallback(() => setIsNewUserWelcome(false), []);

  const openAuthModal = useCallback((options?: OpenAuthModalOptions) => {
    setAuthError(null);
    setAuthModalMode(options?.mode ?? 'signin');
    setAuthModalReason(options?.reason ?? null);
    if (options?.redirectTarget) {
      setPendingRedirect(options.redirectTarget);
    }
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setAuthModalReason(null);
    setAuthError(null);
  }, []);

  const consumePendingRedirect = useCallback((): PendingAuthRedirect | null => {
    const current = pendingRedirect;
    if (current) {
      setPendingRedirect(null);
    }
    return current;
  }, [pendingRedirect]);

  const exitDemoMode = useCallback(() => {
    clearDemoSession();
    setIsDemoMode(false);
  }, []);

  const enterDemoMode = useCallback(() => {
    // Strictly prevent entering Demo Mode while a real Firebase session is active
    if (firebaseUserRef.current) {
      return;
    }
    setAuthError(null);
    setIsNewUserWelcome(false);
    const loaded = loadDemoState();
    setDemoState(loaded);
    setDemoSessionActive(true);
    setIsDemoMode(true);
    setAuthModalOpen(false);
    setAuthModalReason(null);
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = resetDemoState();
    setDemoState(fresh);
  }, []);

  const getBackendToken = useCallback(async (): Promise<string | null> => {
    if (labTokenRef.current) {
      return labTokenRef.current;
    }
    const fbUser = firebaseUserRef.current ?? auth.currentUser;
    if (fbUser) {
      try {
        return await fbUser.getIdToken();
      } catch {
        return null;
      }
    }
    return null;
  }, []);

  const trainingApi = useMemo(() => new TrainingApiClient(getBackendToken), [getBackendToken]);

  const syncFirebaseUserToBackend = useCallback(
    async (fbUser: User | null) => {
      if (labTokenRef.current) {
        return;
      }
      if (!fbUser) {
        setBackendUser(null);
        setBackendAuthSource(null);
        return;
      }
      setBackendLoading(true);
      setBackendError(null);
      try {
        const me = await trainingApi.me();
        setBackendUser(me);
        setBackendAuthSource('firebase');
      } catch {
        // If Firebase token exchange fails in offline preview, allow manual Lab login fallback cleanly
        setBackendUser(null);
        setBackendAuthSource(null);
      } finally {
        setBackendLoading(false);
      }
    },
    [trainingApi]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      firebaseUserRef.current = firebaseUser;
      setUser(firebaseUser);
      setAuthError(null);
      syncUserLanguage(firebaseUser?.uid);

      // Cleanly isolate real Google login: always exit Demo Mode if a verified user signs in
      if (firebaseUser) {
        clearDemoSession();
        setIsDemoMode(false);
      }

      void syncFirebaseUserToBackend(firebaseUser);

      if (!firebaseUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      try {
        const currentLang = getStoredLanguage();
        const { profile: loadedProfile, created } = await ensureUserProfile(
          firebaseUser,
          currentLang
        );
        setProfile(loadedProfile);
        if (created) {
          setIsNewUserWelcome(true);
        }
      } catch (error) {
        const currentLang = getStoredLanguage();
        setAuthError(
          error instanceof Error ? error.message : translateWithLang(currentLang, 'unableToLoadProfile')
        );
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [syncFirebaseUserToBackend, syncUserLanguage]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      const { isNewUser } = await signInOrSignUpWithGoogle();
      // Always exit Demo Mode cleanly on real Google sign-in
      exitDemoMode();
      if (isNewUser) {
        setIsNewUserWelcome(true);
      }
      setAuthModalOpen(false);
      setAuthModalReason(null);
      return true;
    } catch (error) {
      const currentLang = getStoredLanguage();
      const friendly = mapFirebaseAuthError(error, currentLang);
      setAuthError(friendly.message);
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, [exitDemoMode]);

  const signOut = useCallback(async () => {
    setAuthError(null);
    setIsNewUserWelcome(false);
    if (isDemoMode && !firebaseUserRef.current) {
      exitDemoMode();
      return;
    }
    labTokenRef.current = null;
    setBackendUser(null);
    setBackendAuthSource(null);
    exitDemoMode();
    await signOutFirebase();
  }, [exitDemoMode, isDemoMode]);

  const loginLab = useCallback(
    async (email: string, password: string): Promise<BackendPublicUser> => {
      setBackendLoading(true);
      setBackendError(null);
      try {
        const res = await trainingApi.login({ email, password });
        labTokenRef.current = res.accessToken;
        setBackendUser(res.user);
        setBackendAuthSource('lab');
        return res.user;
      } catch (err) {
        const msg = err instanceof TrainingApiError ? err.message : 'Unable to sign in to training lab.';
        setBackendError(msg);
        throw err;
      } finally {
        setBackendLoading(false);
      }
    },
    [trainingApi]
  );

  const registerLab = useCallback(
    async (email: string, password: string, displayName: string): Promise<BackendPublicUser> => {
      setBackendLoading(true);
      setBackendError(null);
      try {
        const res = await trainingApi.register({ email, password, displayName });
        labTokenRef.current = res.accessToken;
        setBackendUser(res.user);
        setBackendAuthSource('lab');
        return res.user;
      } catch (err) {
        const msg = err instanceof TrainingApiError ? err.message : 'Unable to register training account.';
        setBackendError(msg);
        throw err;
      } finally {
        setBackendLoading(false);
      }
    },
    [trainingApi]
  );

  const bootstrapLabAdmin = useCallback(
    async (
      email: string,
      password: string,
      displayName: string,
      passcode?: string
    ): Promise<BackendPublicUser> => {
      setBackendLoading(true);
      setBackendError(null);
      try {
        const res = await trainingApi.bootstrapAdmin({
          email,
          password,
          displayName,
          ...(passcode ? { passcode } : {}),
        });
        labTokenRef.current = res.accessToken;
        setBackendUser(res.user);
        setBackendAuthSource('lab');
        return res.user;
      } catch (err) {
        const msg = err instanceof TrainingApiError ? err.message : 'Unable to claim admin account.';
        setBackendError(msg);
        throw err;
      } finally {
        setBackendLoading(false);
      }
    },
    [trainingApi]
  );

  const signOutLab = useCallback(() => {
    labTokenRef.current = null;
    setBackendError(null);
    if (firebaseUserRef.current) {
      void syncFirebaseUserToBackend(firebaseUserRef.current);
    } else {
      setBackendUser(null);
      setBackendAuthSource(null);
    }
  }, [syncFirebaseUserToBackend]);

  const refreshBackendSession = useCallback(async () => {
    const token = await getBackendToken();
    if (!token) {
      setBackendUser(null);
      setBackendAuthSource(null);
      return;
    }
    setBackendLoading(true);
    setBackendError(null);
    try {
      const me = await trainingApi.me();
      setBackendUser(me);
      setBackendAuthSource(labTokenRef.current ? 'lab' : 'firebase');
    } catch (err) {
      if (labTokenRef.current) {
        labTokenRef.current = null;
      }
      setBackendUser(null);
      setBackendAuthSource(null);
      setBackendError(err instanceof Error ? err.message : 'Session expired');
    } finally {
      setBackendLoading(false);
    }
  }, [getBackendToken, trainingApi]);

  const updateProfileSettings = useCallback(
    async (updates: {
      displayName: string;
      kitchenName: string;
      role: ChefRole;
      targetFoodCostPct: number;
    }) => {
      if (isDemoMode && !user) {
        updateDemoState((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            displayName: updates.displayName.trim().slice(0, 100) || prev.profile.displayName,
            kitchenName: updates.kitchenName.trim().slice(0, 120) || prev.profile.kitchenName,
            role: updates.role,
            targetFoodCostPct: Math.min(60, Math.max(10, Number(updates.targetFoodCostPct) || 30)),
          },
        }));
        return;
      }
      if (!user || !profile) return;
      const updated = await updateUserProfileDoc(user.uid, profile, updates);
      if (updated) {
        setProfile(updated);
      }
    },
    [isDemoMode, profile, updateDemoState, user]
  );

  // Demo CRUD helpers (strictly localStorage only — never touch Firestore)
  const upsertDemoBookmark = useCallback(
    (recipeSlug: string, isFavorite: boolean, notes: string) => {
      const safeSlug = recipeSlug.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
      const safeNotes = notes.slice(0, 500);
      updateDemoState((prev) => ({
        ...prev,
        bookmarks: {
          ...prev.bookmarks,
          [safeSlug]: {
            id: safeSlug,
            ownerId: DEMO_USER.uid,
            recipeSlug: safeSlug,
            isFavorite,
            notes: safeNotes,
          },
        },
      }));
    },
    [updateDemoState]
  );

  const createDemoCustomRecipe = useCallback(
    (input: Omit<CustomRecipeItem, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => {
      const id = makeDemoId('rec');
      const item: CustomRecipeItem = {
        ...input,
        id,
        ownerId: DEMO_USER.uid,
        title: input.title.trim().slice(0, 120),
        ingredients: input.ingredients.map((s) => s.trim().slice(0, 140)).filter(Boolean).slice(0, 40),
        methodSteps: input.methodSteps.map((s) => s.trim().slice(0, 400)).filter(Boolean).slice(0, 30),
        allergens: input.allergens.map((s) => s.trim().slice(0, 40)).filter(Boolean).slice(0, 15),
      };
      updateDemoState((prev) => ({
        ...prev,
        customRecipes: [item, ...prev.customRecipes],
      }));
    },
    [updateDemoState]
  );

  const deleteDemoDocument = useCallback(
    (
      collectionName: 'productionLogs' | 'temperatureLogs' | 'sensoryEvaluations' | 'customRecipes',
      id: string
    ) => {
      updateDemoState((prev) => ({
        ...prev,
        [collectionName]: prev[collectionName].filter((item) => item.id !== id),
      }));
    },
    [updateDemoState]
  );

  const createDemoProductionLog = useCallback(
    (input: Omit<ProductionLogItem, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => {
      const item: ProductionLogItem = {
        ...input,
        id: makeDemoId('prod'),
        ownerId: DEMO_USER.uid,
        date: input.date.slice(0, 10),
        product: input.product.trim().slice(0, 120),
        batchSize: input.batchSize.trim().slice(0, 40),
        operator: input.operator.trim().slice(0, 80),
        notes: input.notes.trim().slice(0, 500),
      };
      updateDemoState((prev) => ({
        ...prev,
        productionLogs: [item, ...prev.productionLogs].sort((a, b) => b.date.localeCompare(a.date)),
      }));
    },
    [updateDemoState]
  );

  const updateDemoProductionStatus = useCallback(
    (
      id: string,
      nextStatus: ProductionStatus,
      actualYield: string,
      endTime: string,
      notes: string
    ) => {
      updateDemoState((prev) => ({
        ...prev,
        productionLogs: prev.productionLogs.map((item) =>
          item.id === id
            ? {
                ...item,
                status: nextStatus,
                actualYield: actualYield.trim().slice(0, 60),
                endTime: endTime.trim().slice(0, 10),
                notes: notes.trim().slice(0, 500),
              }
            : item
        ),
      }));
    },
    [updateDemoState]
  );

  const createDemoTempLog = useCallback(
    (input: Omit<TemperatureLogItem, 'id' | 'ownerId' | 'status' | 'createdAt' | 'updatedAt'>) => {
      const clampedTemp = Math.max(-50, Math.min(600, Number(input.temperatureC)));
      const item: TemperatureLogItem = {
        ...input,
        id: makeDemoId('temp'),
        ownerId: DEMO_USER.uid,
        date: input.date.slice(0, 10),
        equipment: input.equipment.trim().slice(0, 80),
        temperatureC: clampedTemp,
        status: evaluateTemperatureStatus(input.category, clampedTemp),
        correctiveAction: input.correctiveAction.trim().slice(0, 300),
        initials: input.initials.trim().slice(0, 10),
      };
      updateDemoState((prev) => ({
        ...prev,
        temperatureLogs: [item, ...prev.temperatureLogs].sort((a, b) => b.date.localeCompare(a.date)),
      }));
    },
    [updateDemoState]
  );

  const createDemoSensory = useCallback(
    (input: Omit<SensoryEvaluationItem, 'id' | 'ownerId' | 'overall' | 'createdAt' | 'updatedAt'>) => {
      const clamp = (v: number) => Math.max(1, Math.min(5, Math.round(v * 10) / 10));
      const a = clamp(input.appearance);
      const c = clamp(input.colour);
      const t = clamp(input.texture);
      const f = clamp(input.flavour);
      const ar = clamp(input.aroma);
      const item: SensoryEvaluationItem = {
        ...input,
        id: makeDemoId('sens'),
        ownerId: DEMO_USER.uid,
        recipeTitle: input.recipeTitle.trim().slice(0, 120),
        batchDate: input.batchDate.slice(0, 10),
        evaluator: input.evaluator.trim().slice(0, 80),
        appearance: a,
        colour: c,
        texture: t,
        flavour: f,
        aroma: ar,
        overall: Math.round(((a + c + t + f + ar) / 5) * 10) / 10,
        comments: input.comments.trim().slice(0, 600),
      };
      updateDemoState((prev) => ({
        ...prev,
        sensoryEvaluations: [item, ...prev.sensoryEvaluations].sort((a, b) =>
          b.batchDate.localeCompare(a.batchDate)
        ),
      }));
    },
    [updateDemoState]
  );

  const toggleDemoMastery = useCallback(
    (itemId: string) => {
      updateDemoState((prev) => ({
        ...prev,
        masteredMap: {
          ...prev.masteredMap,
          [itemId]: !prev.masteredMap[itemId],
        },
      }));
    },
    [updateDemoState]
  );

  const resetDemoMastery = useCallback(() => {
    updateDemoState((prev) => ({
      ...prev,
      masteredMap: {},
    }));
  }, [updateDemoState]);

  const addDemoPrepItem = useCallback(
    (label: string, quantity: string, category: PrepListItem['category']) => {
      const cleanLabel = label.trim().slice(0, 100);
      if (!cleanLabel) return;
      const item: PrepListItem = {
        id: makeDemoId('prep'),
        label: cleanLabel,
        quantity: quantity.trim().slice(0, 40) || '1 unit',
        category,
        checked: false,
      };
      updateDemoState((prev) => ({
        ...prev,
        prepList: [item, ...prev.prepList],
      }));
    },
    [updateDemoState]
  );

  const toggleDemoPrepItem = useCallback(
    (id: string) => {
      updateDemoState((prev) => ({
        ...prev,
        prepList: prev.prepList.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item
        ),
      }));
    },
    [updateDemoState]
  );

  const deleteDemoPrepItem = useCallback(
    (id: string) => {
      updateDemoState((prev) => ({
        ...prev,
        prepList: prev.prepList.filter((item) => item.id !== id),
      }));
    },
    [updateDemoState]
  );

  const isAuthenticated = Boolean(user || isDemoMode);
  const activeDisplayName = user
    ? profile?.displayName || user.displayName || 'Chef'
    : isDemoMode
      ? demoState.profile.displayName
      : '';
  const activeKitchenName = user
    ? profile?.kitchenName || ''
    : isDemoMode
      ? demoState.profile.kitchenName
      : '';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        authBusy,
        authError,
        clearAuthError,
        isNewUserWelcome,
        dismissNewUserWelcome,
        isDemoMode,
        isAuthenticated,
        demoState,
        activeDisplayName,
        activeKitchenName,
        authModalOpen,
        authModalMode,
        authModalReason,
        pendingRedirect,
        openAuthModal,
        closeAuthModal,
        setAuthModalMode,
        consumePendingRedirect,
        signInWithGoogle,
        enterDemoMode,
        exitDemoMode,
        resetDemoData,
        signOut,
        updateProfileSettings,
        upsertDemoBookmark,
        createDemoCustomRecipe,
        deleteDemoDocument,
        createDemoProductionLog,
        updateDemoProductionStatus,
        createDemoTempLog,
        createDemoSensory,
        toggleDemoMastery,
        resetDemoMastery,
        addDemoPrepItem,
        toggleDemoPrepItem,
        deleteDemoPrepItem,
        backendUser,
        backendAuthSource,
        backendLoading,
        backendError,
        trainingApi,
        loginLab,
        registerLab,
        bootstrapLabAdmin,
        signOutLab,
        refreshBackendSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
