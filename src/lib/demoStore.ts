import {
  CustomRecipeItem,
  ProductionLogItem,
  RecipeBookmarkItem,
  SensoryEvaluationItem,
  TemperatureLogItem,
} from './kitchenRepository';
import { ChefRole } from './authService';

export const DEMO_SANDBOX_KEY = 'atelier-demo-sandbox-v1';
export const DEMO_ACTIVE_KEY = 'atelier-demo-active-v1';

export const DEMO_USER = {
  uid: 'demo-chef-sandbox',
  displayName: 'Chef Demo',
  email: 'demo@atelier.local',
  kitchenName: 'Demo Sandbox Bakery',
  role: 'pastry_chef' as ChefRole,
  targetFoodCostPct: 30,
};

export interface PrepListItem {
  id: string;
  label: string;
  quantity: string;
  category: 'dry' | 'dairy' | 'produce' | 'other';
  checked: boolean;
}

export interface DemoProfileState {
  uid: string;
  email: string;
  displayName: string;
  kitchenName: string;
  role: ChefRole;
  targetFoodCostPct: number;
}

export interface DemoSandboxState {
  profile: DemoProfileState;
  bookmarks: Record<string, RecipeBookmarkItem>;
  customRecipes: CustomRecipeItem[];
  productionLogs: ProductionLogItem[];
  temperatureLogs: TemperatureLogItem[];
  sensoryEvaluations: SensoryEvaluationItem[];
  masteredMap: Record<string, boolean>;
  prepList: PrepListItem[];
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function makeDemoId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `demo_${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Generates deterministic, realistic sample kitchen data strictly for local
 * sandbox exploration. Never written to Firestore or real auth tables.
 */
export function createInitialDemoState(): DemoSandboxState {
  const today = todayIso();
  const yesterday = yesterdayIso();

  return {
    profile: { ...DEMO_USER },
    bookmarks: {
      croissants: {
        id: 'croissants',
        ownerId: DEMO_USER.uid,
        recipeSlug: 'croissants',
        isFavorite: true,
        notes: 'Keep butter block at 14°C before first lock-in; proof at 26°C / 78% RH.',
      },
      'sourdough-boule': {
        id: 'sourdough-boule',
        ownerId: DEMO_USER.uid,
        recipeSlug: 'sourdough-boule',
        isFavorite: true,
        notes: 'Target 25°C dough temp after autolyse. Three coil folds spaced 35 min apart.',
      },
      'creme-patissiere': {
        id: 'creme-patissiere',
        ownerId: DEMO_USER.uid,
        recipeSlug: 'creme-patissiere',
        isFavorite: true,
        notes: 'Whisk vigorously for 90s past first boil to eliminate starch rawness.',
      },
    },
    customRecipes: [],
    productionLogs: [
      {
        id: 'demo_prod_1',
        ownerId: DEMO_USER.uid,
        date: today,
        product: 'Croissants',
        batchSize: '24 pcs',
        startTime: '05:30',
        endTime: '09:15',
        actualYield: '24 pcs',
        operator: 'Chef Demo',
        status: 'completed',
        notes: 'Sample batch: clean honeycomb interior and even golden glaze.',
      },
      {
        id: 'demo_prod_2',
        ownerId: DEMO_USER.uid,
        date: today,
        product: 'Sourdough Boule',
        batchSize: '6 loaves',
        startTime: '06:00',
        endTime: '',
        actualYield: '',
        operator: 'Chef Demo',
        status: 'in_progress',
        notes: 'Sample batch: bulk fermentation fold #2 complete.',
      },
    ],
    temperatureLogs: [
      {
        id: 'demo_temp_1',
        ownerId: DEMO_USER.uid,
        date: today,
        time: '06:15',
        equipment: 'Walk-In Chiller #1',
        category: 'chilled',
        temperatureC: 3.1,
        status: 'nominal',
        correctiveAction: '',
        initials: 'CD',
      },
      {
        id: 'demo_temp_2',
        ownerId: DEMO_USER.uid,
        date: yesterday,
        time: '07:00',
        equipment: 'Deck Proofer',
        category: 'proofer',
        temperatureC: 26.5,
        status: 'nominal',
        correctiveAction: '',
        initials: 'CD',
      },
    ],
    sensoryEvaluations: [
      {
        id: 'demo_sens_1',
        ownerId: DEMO_USER.uid,
        recipeTitle: 'Croissants',
        batchDate: today,
        evaluator: 'Chef Demo',
        appearance: 5,
        colour: 5,
        texture: 4,
        flavour: 5,
        aroma: 5,
        overall: 4.8,
        comments: 'Sample evaluation: crisp laminated shell with buttery aroma.',
      },
    ],
    masteredMap: {
      'cmpc-vienna': true,
      'cmpc-french': true,
      'cmpc-campagne': true,
      'cmpc-plain-croissant': true,
      'cmpc-brioche': true,
      'cmpc-sacher': true,
    },
    prepList: [
      {
        id: 'demo_prep_1',
        label: 'Strong bread flour (T65)',
        quantity: '5 kg',
        category: 'dry',
        checked: false,
      },
      {
        id: 'demo_prep_2',
        label: 'Cultured laminating butter (84%)',
        quantity: '1 kg',
        category: 'dairy',
        checked: false,
      },
      {
        id: 'demo_prep_3',
        label: 'Whole milk',
        quantity: '2 L',
        category: 'dairy',
        checked: true,
      },
      {
        id: 'demo_prep_4',
        label: 'Fresh egg yolks',
        quantity: '250 g',
        category: 'dairy',
        checked: false,
      },
      {
        id: 'demo_prep_5',
        label: 'Madagascar vanilla beans',
        quantity: '3 pods',
        category: 'produce',
        checked: false,
      },
      {
        id: 'demo_prep_6',
        label: 'Fine sea salt',
        quantity: '100 g',
        category: 'dry',
        checked: true,
      },
    ],
  };
}

export function isDemoSessionActive(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DEMO_ACTIVE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setDemoSessionActive(active: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (active) {
      window.localStorage.setItem(DEMO_ACTIVE_KEY, '1');
    } else {
      window.localStorage.removeItem(DEMO_ACTIVE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDemoState(): DemoSandboxState {
  if (typeof window === 'undefined') {
    return createInitialDemoState();
  }
  try {
    const raw = window.localStorage.getItem(DEMO_SANDBOX_KEY);
    if (!raw) {
      const initial = createInitialDemoState();
      window.localStorage.setItem(DEMO_SANDBOX_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<DemoSandboxState>;
    const fallback = createInitialDemoState();
    return {
      profile: parsed.profile ? { ...fallback.profile, ...parsed.profile } : fallback.profile,
      bookmarks: parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : fallback.bookmarks,
      customRecipes: Array.isArray(parsed.customRecipes) ? parsed.customRecipes : fallback.customRecipes,
      productionLogs: Array.isArray(parsed.productionLogs) ? parsed.productionLogs : fallback.productionLogs,
      temperatureLogs: Array.isArray(parsed.temperatureLogs) ? parsed.temperatureLogs : fallback.temperatureLogs,
      sensoryEvaluations: Array.isArray(parsed.sensoryEvaluations) ? parsed.sensoryEvaluations : fallback.sensoryEvaluations,
      masteredMap: parsed.masteredMap && typeof parsed.masteredMap === 'object' ? parsed.masteredMap : fallback.masteredMap,
      prepList: Array.isArray(parsed.prepList) ? parsed.prepList : fallback.prepList,
    };
  } catch {
    return createInitialDemoState();
  }
}

export function saveDemoState(state: DemoSandboxState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DEMO_SANDBOX_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetDemoState(): DemoSandboxState {
  const fresh = createInitialDemoState();
  saveDemoState(fresh);
  return fresh;
}

export function clearDemoSession(): void {
  setDemoSessionActive(false);
}
