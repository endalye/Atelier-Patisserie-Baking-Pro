import {
  AppError,
  FormulaIngredient,
  IngredientRole,
  RecipeFormula,
  ScaledBatchResult,
  ScaledIngredientLine,
} from '../types/domain.ts';

export interface ScaleRecipeOptions {
  scaleFactor?: number;
  targetPortions?: number;
  targetTotalGrams?: number;
  /** Map of fromIngredientId -> target replacement name */
  substitutions?: Record<string, string>;
}

export interface TraineeSubmittedIngredient {
  ingredientId: string;
  grams: number;
}

export interface ScalingVerificationResult {
  valid: boolean;
  discrepancies: {
    ingredientId: string;
    ingredientName: string;
    expectedGrams: number;
    submittedGrams: number;
    deviationPct: number;
  }[];
  summary: string;
}

/**
 * Culinary precision rounding:
 * - Micro-ingredients (yeast, salt) preserve 0.1 g accuracy up to 50 g.
 * - Bulk ingredients >= 1000 g round to nearest 5 g.
 * - Medium weights 100–999 g round to nearest 1 g.
 * - Small weights 10–99 g round to nearest 0.5 g.
 */
export function roundCulinaryWeight(grams: number, role: IngredientRole): number {
  if (!Number.isFinite(grams) || grams < 0) return 0;
  const isMicro = role === 'yeast_fresh' || role === 'yeast_instant' || role === 'salt';
  if (isMicro && grams < 50) {
    return Math.round(grams * 10) / 10;
  }
  if (grams >= 1000) {
    return Math.round(grams / 5) * 5;
  }
  if (grams >= 100) {
    return Math.round(grams);
  }
  if (grams >= 10) {
    return Math.round(grams * 2) / 2;
  }
  return Math.round(grams * 10) / 10;
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function applySubstitution(
  ing: FormulaIngredient,
  recipe: RecipeFormula,
  requestedTargetName: string | undefined,
  warnings: string[],
  appliedSubstitutions: string[]
): {
  effectiveName: string;
  effectiveRole: IngredientRole;
  effectiveWaterRatio: number;
  effectiveFlourRatio: number;
  multiplier: number;
  substitutedFrom?: string;
  substitutionNote?: string;
} {
  if (!requestedTargetName) {
    return {
      effectiveName: ing.name,
      effectiveRole: ing.role,
      effectiveWaterRatio: ing.waterContentRatio,
      effectiveFlourRatio: ing.flourContentRatio,
      multiplier: 1,
    };
  }

  const normalized = requestedTargetName.trim().toLowerCase();
  const rule = recipe.substitutions.find(
    (s) =>
      s.fromIngredientId === ing.id &&
      s.toIngredientName.toLowerCase() === normalized
  );

  if (!rule) {
    throw new AppError(
      400,
      'VALIDATION_ERROR',
      `Substitution "${requestedTargetName}" is not permitted for ingredient "${ing.name}" in recipe "${recipe.title}".`
    );
  }

  appliedSubstitutions.push(`${ing.name} -> ${rule.toIngredientName}`);
  warnings.push(`Substitution applied (${ing.name} -> ${rule.toIngredientName}): ${rule.note}`);

  return {
    effectiveName: rule.toIngredientName,
    effectiveRole: rule.toRole,
    effectiveWaterRatio: rule.waterContentRatio,
    effectiveFlourRatio: rule.flourContentRatio,
    multiplier: rule.weightMultiplier,
    substitutedFrom: ing.name,
    substitutionNote: rule.note,
  };
}

export function scaleRecipeFormula(
  recipe: RecipeFormula,
  options: ScaleRecipeOptions = {}
): ScaledBatchResult {
  let scaleFactor = options.scaleFactor ?? 1;

  if (options.targetPortions !== undefined) {
    if (options.targetPortions <= 0) {
      throw new AppError(400, 'VALIDATION_ERROR', 'targetPortions must be greater than zero.');
    }
    scaleFactor = options.targetPortions / recipe.basePortions;
  } else if (options.targetTotalGrams !== undefined) {
    if (options.targetTotalGrams <= 0) {
      throw new AppError(400, 'VALIDATION_ERROR', 'targetTotalGrams must be greater than zero.');
    }
    scaleFactor = options.targetTotalGrams / recipe.baseBatchGrams;
  }

  if (!Number.isFinite(scaleFactor) || scaleFactor < 0.25 || scaleFactor > 50) {
    throw new AppError(
      400,
      'VALIDATION_ERROR',
      `Scale factor must be between 0.25x and 50x (received ${scaleFactor}).`
    );
  }

  const warnings: string[] = [];
  const appliedSubstitutions: string[] = [];
  const requestedSubs = options.substitutions ?? {};

  // First pass computes raw substituted & scaled weights
  const rawLines = recipe.ingredients.map((ing) => {
    const sub = applySubstitution(
      ing,
      recipe,
      requestedSubs[ing.id],
      warnings,
      appliedSubstitutions
    );
    const rawScaled = ing.grams * scaleFactor * sub.multiplier;
    const scaledGrams = roundCulinaryWeight(rawScaled, sub.effectiveRole);
    return {
      ing,
      sub,
      scaledGrams,
      waterGrams: roundToOneDecimal(scaledGrams * sub.effectiveWaterRatio),
      flourGrams: roundToOneDecimal(scaledGrams * sub.effectiveFlourRatio),
    };
  });

  // Check for unknown substitution keys
  for (const key of Object.keys(requestedSubs)) {
    if (!recipe.ingredients.some((i) => i.id === key)) {
      throw new AppError(
        400,
        'VALIDATION_ERROR',
        `Unknown ingredientId "${key}" in substitutions map.`
      );
    }
  }

  const totalFlourGrams = roundToOneDecimal(
    rawLines.reduce((sum, l) => sum + l.flourGrams, 0)
  );
  const totalWaterEquivalentGrams = roundToOneDecimal(
    rawLines.reduce((sum, l) => sum + l.waterGrams, 0)
  );
  const totalBatchGrams = roundToOneDecimal(
    rawLines.reduce((sum, l) => sum + l.scaledGrams, 0)
  );

  // If flour is 0 (e.g., sugar/creams), guard denominator
  const flourBase = totalFlourGrams > 0 ? totalFlourGrams : totalBatchGrams;
  const hydrationPct =
    totalFlourGrams > 0
      ? roundToOneDecimal((totalWaterEquivalentGrams / totalFlourGrams) * 100)
      : 0;

  if (
    totalFlourGrams > 0 &&
    Math.abs(hydrationPct - recipe.targetHydrationPct) >= 2.5
  ) {
    warnings.push(
      `Adjusted hydration is ${hydrationPct}% vs formula baseline ${recipe.targetHydrationPct}%. Adjust bench water if dough feels stiff or slack.`
    );
  }

  if (scaleFactor >= 10) {
    warnings.push(
      `High-volume scale (${roundToOneDecimal(scaleFactor)}x): reduce mixer friction factor by ~1.5 °C and monitor bulk dough temperature closely.`
    );
  }

  const ingredients: ScaledIngredientLine[] = rawLines.map((l) => ({
    ingredientId: l.ing.id,
    name: l.sub.effectiveName,
    role: l.sub.effectiveRole,
    baseGrams: l.ing.grams,
    scaledGrams: l.scaledGrams,
    bakersPct: roundToOneDecimal((l.scaledGrams / flourBase) * 100),
    waterGrams: l.waterGrams,
    flourGrams: l.flourGrams,
    ...(l.sub.substitutedFrom ? { substitutedFrom: l.sub.substitutedFrom } : {}),
    ...(l.sub.substitutionNote ? { substitutionNote: l.sub.substitutionNote } : {}),
  }));

  return {
    recipeId: recipe.id,
    recipeTitle: recipe.title,
    scaleFactor: Math.round(scaleFactor * 1000) / 1000,
    targetPortions: Math.max(1, Math.round(recipe.basePortions * scaleFactor)),
    totalFlourGrams,
    totalWaterEquivalentGrams,
    totalBatchGrams,
    hydrationPct,
    ingredients,
    appliedSubstitutions,
    warnings,
  };
}

/**
 * Validates trainee's manually scaled weights against canonical engine output.
 * Detects common mistakes like failing to scale salt/yeast or off-by-10x errors.
 */
export function verifyTraineeScaling(
  expected: ScaledBatchResult,
  submitted: TraineeSubmittedIngredient[],
  tolerancePct = 3
): ScalingVerificationResult {
  const submittedMap = new Map(submitted.map((s) => [s.ingredientId, s.grams]));
  const discrepancies: ScalingVerificationResult['discrepancies'] = [];

  for (const line of expected.ingredients) {
    const submittedVal = submittedMap.get(line.ingredientId);
    if (submittedVal === undefined) {
      discrepancies.push({
        ingredientId: line.ingredientId,
        ingredientName: line.name,
        expectedGrams: line.scaledGrams,
        submittedGrams: 0,
        deviationPct: 100,
      });
      continue;
    }

    const diff = Math.abs(submittedVal - line.scaledGrams);
    const allowedAbs = Math.max(0.5, (line.scaledGrams * tolerancePct) / 100);
    if (diff > allowedAbs) {
      const deviationPct =
        line.scaledGrams > 0
          ? Math.round((diff / line.scaledGrams) * 1000) / 10
          : 100;
      discrepancies.push({
        ingredientId: line.ingredientId,
        ingredientName: line.name,
        expectedGrams: line.scaledGrams,
        submittedGrams: submittedVal,
        deviationPct,
      });
    }
  }

  return {
    valid: discrepancies.length === 0,
    discrepancies,
    summary:
      discrepancies.length === 0
        ? 'All ingredient weights and baker percentages verified within culinary tolerance.'
        : `${discrepancies.length} ingredient(s) deviate from target baker's percentages.`,
  };
}
