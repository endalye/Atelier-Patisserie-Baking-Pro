import { EXPANDED_CMPC_MASTER_RECIPES } from '../data/expanded/cmpcMasterRecipes';
import { StandardizedRecipe } from '../data/recipeBuilder';
import { AppLanguage } from './translations';
import { CMPC_TRANSLATIONS_PART1, CmpcRecipeTranslation, TriText } from './cmpcRecipesI18nPart1';
import { CMPC_TRANSLATIONS_PART2 } from './cmpcRecipesI18nPart2';

export const CMPC_RECIPE_I18N: Record<string, CmpcRecipeTranslation> = {
  ...CMPC_TRANSLATIONS_PART1,
  ...CMPC_TRANSLATIONS_PART2,
};

export const CMPC_TITLES_AR: Record<string, string> = {};
export const CMPC_TITLES_AM: Record<string, string> = {};
export const CMPC_TITLES_OM: Record<string, string> = {};

const CMPC_CLASS_MAP: Record<string, TriText> = {};
const CMPC_YIELD_MAP: Record<string, TriText> = {};
const CMPC_TIME_MAP: Record<string, TriText> = {};
const CMPC_TEMP_MAP: Record<string, TriText> = {};
const CMPC_STORAGE_MAP: Record<string, TriText> = {};
const CMPC_ING_MAP: Record<string, TriText> = {};

for (const recipe of EXPANDED_CMPC_MASTER_RECIPES) {
  const tr = CMPC_RECIPE_I18N[recipe.id];
  if (!tr) continue;

  CMPC_TITLES_AR[recipe.id] = tr.title.ar;
  CMPC_TITLES_AM[recipe.id] = tr.title.am;
  CMPC_TITLES_OM[recipe.id] = tr.title.om;

  if (recipe.classification) {
    CMPC_CLASS_MAP[recipe.classification.trim()] = tr.classification;
  }
  if (recipe.yieldText) {
    CMPC_YIELD_MAP[recipe.yieldText.trim()] = tr.yieldText;
  }
  if (recipe.prepTime) {
    CMPC_TIME_MAP[recipe.prepTime.trim()] = tr.prepTime;
  }
  if (recipe.bakeTime) {
    CMPC_TIME_MAP[recipe.bakeTime.trim()] = tr.bakeTime;
  }
  if (recipe.productionTime) {
    CMPC_TIME_MAP[recipe.productionTime.trim()] = tr.bakeTime;
  }
  if (recipe.ovenTemp) {
    CMPC_TEMP_MAP[recipe.ovenTemp.trim()] = tr.ovenTemp;
  }
  if (recipe.storage) {
    CMPC_STORAGE_MAP[recipe.storage.trim()] = tr.storage;
  }

  recipe.ingredients.forEach((ing, idx) => {
    const ingTr = tr.ingredients[idx];
    if (ingTr) {
      CMPC_ING_MAP[ing.name.trim()] = ingTr;
    }
  });
}

function pickFromMap(
  map: Record<string, TriText>,
  raw: string | undefined,
  lang: AppLanguage
): string | undefined {
  if (!raw || lang === 'en') return undefined;
  const entry = map[raw.trim()];
  if (!entry) return undefined;
  return entry[lang];
}

export function getCmpcClassification(raw: string, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_CLASS_MAP, raw, lang);
}

export function getCmpcYield(raw: string, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_YIELD_MAP, raw, lang);
}

export function getCmpcTime(raw: string, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_TIME_MAP, raw, lang);
}

export function getCmpcTemp(raw: string, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_TEMP_MAP, raw, lang);
}

export function getCmpcStorage(raw: string | undefined, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_STORAGE_MAP, raw, lang);
}

export function getCmpcIngredient(raw: string, lang: AppLanguage): string | undefined {
  return pickFromMap(CMPC_ING_MAP, raw, lang);
}

export function getCmpcRecipeDetail(
  recipe: StandardizedRecipe,
  lang: AppLanguage
): {
  steps?: string[];
  qualityStandard?: string;
  storage?: string;
  chefNote?: string;
} | null {
  if (lang === 'en') return null;
  const tr = CMPC_RECIPE_I18N[recipe.id];
  if (!tr) return null;
  return {
    steps: tr.steps.map((s) => s[lang]),
    qualityStandard: tr.qualityStandard[lang],
    storage: tr.storage[lang],
    chefNote: tr.chefNote ? tr.chefNote[lang] : undefined,
  };
}
