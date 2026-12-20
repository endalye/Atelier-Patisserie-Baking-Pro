import { User, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleAuthProvider,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { AppLanguage, TranslationKey } from '../i18n/translations';
import { translateWithLang } from '../i18n/I18nContext';

export type ChefRole = 'baker' | 'pastry_chef' | 'instructor';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  kitchenName: string;
  role: ChefRole;
  targetFoodCostPct: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface FriendlyAuthError {
  code: string;
  message: string;
  recoverable: boolean;
}

export interface GoogleAuthFlowResult {
  firebaseUser: User;
  isNewUser: boolean;
}

/**
 * Configures Google OAuth provider so users can always choose their account
 * cleanly when signing up, signing in, or switching away from Demo Mode.
 */
function configureGoogleProvider() {
  googleAuthProvider.setCustomParameters({
    prompt: 'select_account',
  });
}

/**
 * Maps Firebase Auth error codes to concise, friendly, localized messages
 * for popup blockers, cancelled flows, unauthorized domains, and network issues.
 */
export function mapFirebaseAuthError(error: unknown, lang: AppLanguage): FriendlyAuthError {
  const rawCode =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '')
      : '';
  const rawMsg = error instanceof Error ? error.message : String(error ?? '');

  const keyForCode = (key: TranslationKey, vars?: Record<string, string | number>) =>
    translateWithLang(lang, key, vars);

  switch (rawCode) {
    case 'auth/popup-blocked':
      return {
        code: rawCode,
        message: keyForCode('authErrPopupBlocked'),
        recoverable: true,
      };
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        code: rawCode,
        message: keyForCode('authErrCancelled'),
        recoverable: true,
      };
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
      return {
        code: rawCode,
        message: keyForCode('authErrUnauthorizedDomain', { domain: host }),
        recoverable: false,
      };
    }
    case 'auth/network-request-failed':
      return {
        code: rawCode,
        message: keyForCode('authErrNetwork'),
        recoverable: true,
      };
    case 'auth/account-exists-with-different-credential':
      return {
        code: rawCode,
        message: keyForCode('authErrAccountConflict'),
        recoverable: false,
      };
    case 'auth/user-disabled':
      return {
        code: rawCode,
        message: keyForCode('authErrUserDisabled'),
        recoverable: false,
      };
    case 'auth/operation-not-allowed':
      return {
        code: rawCode,
        message: keyForCode('authErrProviderDisabled'),
        recoverable: false,
      };
    default:
      if (rawMsg.toLowerCase().includes('popup')) {
        return {
          code: rawCode || 'auth/popup-error',
          message: keyForCode('authErrPopupBlocked'),
          recoverable: true,
        };
      }
      return {
        code: rawCode || 'auth/unknown',
        message: rawMsg || keyForCode('googleSignInFailed'),
        recoverable: true,
      };
  }
}

/**
 * Unified Google OAuth sign-up / sign-in flow using Firebase popup auth.
 * Returns whether this visitor is a newly created account so the UI can
 * welcome them cleanly and initialize default cooking preferences.
 */
export async function signInOrSignUpWithGoogle(): Promise<GoogleAuthFlowResult> {
  configureGoogleProvider();
  const credential = await signInWithPopup(auth, googleAuthProvider);
  const createdAt = credential.user.metadata.creationTime;
  const lastSignInAt = credential.user.metadata.lastSignInTime;
  const isNewUser = Boolean(createdAt && lastSignInAt && createdAt === lastSignInAt);
  return { firebaseUser: credential.user, isNewUser };
}

/**
 * Loads an existing chef profile from Firestore `users/{uid}`, or creates
 * a default profile automatically for first-time Google sign-ups.
 */
export async function ensureUserProfile(
  firebaseUser: User,
  lang: AppLanguage
): Promise<{ profile: UserProfile | null; created: boolean }> {
  const userPath = `users/${firebaseUser.uid}`;
  const userRef = doc(db, 'users', firebaseUser.uid);

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return { profile: snap.data() as UserProfile, created: false };
    }

    const initialData = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || 'chef@kitchen.local',
      displayName: (
        firebaseUser.displayName || translateWithLang(lang, 'defaultChefName')
      ).slice(0, 100),
      kitchenName: translateWithLang(lang, 'defaultKitchenName'),
      role: 'pastry_chef' as ChefRole,
      targetFoodCostPct: 30,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(userRef, initialData);
    const createdSnap = await getDoc(userRef);
    return {
      profile: createdSnap.exists() ? (createdSnap.data() as UserProfile) : null,
      created: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function updateUserProfileDoc(
  uid: string,
  currentProfile: UserProfile,
  updates: {
    displayName: string;
    kitchenName: string;
    role: ChefRole;
    targetFoodCostPct: number;
  }
): Promise<UserProfile | null> {
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const sanitizedDisplay = updates.displayName.trim().slice(0, 100) || currentProfile.displayName;
  const sanitizedKitchen = updates.kitchenName.trim().slice(0, 120) || currentProfile.kitchenName;
  const clampedPct = Math.min(60, Math.max(10, Number(updates.targetFoodCostPct) || 30));

  try {
    await updateDoc(userRef, {
      displayName: sanitizedDisplay,
      kitchenName: sanitizedKitchen,
      role: updates.role,
      targetFoodCostPct: clampedPct,
      updatedAt: serverTimestamp(),
    });
    const updatedSnap = await getDoc(userRef);
    return updatedSnap.exists() ? (updatedSnap.data() as UserProfile) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function signOutFirebase(): Promise<void> {
  await firebaseSignOut(auth);
}
