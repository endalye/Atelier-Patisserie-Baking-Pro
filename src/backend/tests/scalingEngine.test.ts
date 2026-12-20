import assert from 'node:assert/strict';
import test from 'node:test';
import {
  roundCulinaryWeight,
  scaleRecipeFormula,
  verifyTraineeScaling,
} from '../domain/scalingEngine.ts';
import { buildSeedRecipes } from '../seed/seedData.ts';

const recipes = buildSeedRecipes('2026-12-17T08:00:00.000Z');
const sourdough = recipes.find((r) => r.id === 'rec_country_sourdough')!;
const croissants = recipes.find((r) => r.id === 'rec_classic_croissants')!;

test('calculates baker percentages and true hydration accurately at 1x', () => {
  const scaled = scaleRecipeFormula(sourdough, { scaleFactor: 1 });

  // Flour = 850 + 150 + 0.5*200 = 1100g; Water = 750 + 0.5*200 = 850g -> 77.3%
  assert.equal(scaled.totalFlourGrams, 1100);
  assert.equal(scaled.totalWaterEquivalentGrams, 850);
  assert.equal(scaled.hydrationPct, 77.3);

  const saltLine = scaled.ingredients.find((i) => i.ingredientId === 'ing_salt')!;
  assert.equal(saltLine.scaledGrams, 20);
  assert.equal(saltLine.bakersPct, 1.8);
});

test('scales dynamically up to 50x with clean culinary rounding and volume warning', () => {
  const scaled = scaleRecipeFormula(sourdough, { scaleFactor: 50 });

  assert.equal(scaled.scaleFactor, 50);
  assert.equal(scaled.targetPortions, 100);

  const breadFlour = scaled.ingredients.find((i) => i.ingredientId === 'ing_bread_flour')!;
  assert.equal(breadFlour.scaledGrams, 42500);

  const salt = scaled.ingredients.find((i) => i.ingredientId === 'ing_salt')!;
  assert.equal(salt.scaledGrams, 1000);
  assert.ok(scaled.warnings.some((w) => w.includes('High-volume scale')));
});

test('scales by targetPortions and preserves micro-ingredient rounding for yeast', () => {
  assert.equal(roundCulinaryWeight(2.34, 'yeast_instant'), 2.3);
  assert.equal(roundCulinaryWeight(1243, 'flour'), 1245);

  const scaled = scaleRecipeFormula(croissants, { targetPortions: 6 }); // 0.5x
  assert.equal(scaled.scaleFactor, 0.5);
  assert.equal(scaled.targetPortions, 6);
  const yeast = scaled.ingredients.find((i) => i.ingredientId === 'ing_fresh_yeast')!;
  assert.equal(yeast.scaledGrams, 10.5);
});

test('applies permitted ingredient substitutions with weight multipliers and rejects invalid swaps', () => {
  const scaled = scaleRecipeFormula(croissants, {
    scaleFactor: 2,
    substitutions: {
      ing_fresh_yeast: 'Instant dry yeast',
      ing_milk: 'Unsweetened barista oat milk',
    },
  });

  const yeast = scaled.ingredients.find((i) => i.ingredientId === 'ing_fresh_yeast')!;
  // 21 * 2 * 0.35 = 14.7 g
  assert.equal(yeast.name, 'Instant dry yeast');
  assert.equal(yeast.scaledGrams, 14.7);
  assert.equal(scaled.appliedSubstitutions.length, 2);

  assert.throws(
    () =>
      scaleRecipeFormula(croissants, {
        scaleFactor: 1,
        substitutions: { ing_fresh_yeast: 'Baking powder' },
      }),
    /not permitted/
  );
});

test('detects trainee scaling mistakes when salt or flour is miscalculated', () => {
  const expected = scaleRecipeFormula(sourdough, { scaleFactor: 3 });
  const submitted = expected.ingredients.map((i) => ({
    ingredientId: i.ingredientId,
    // Trainee forgets to scale salt by 3x (leaves at 20g instead of 60g)
    grams: i.ingredientId === 'ing_salt' ? 20 : i.scaledGrams,
  }));

  const result = verifyTraineeScaling(expected, submitted);
  assert.equal(result.valid, false);
  assert.equal(result.discrepancies.length, 1);
  assert.equal(result.discrepancies[0].ingredientId, 'ing_salt');
  assert.equal(result.discrepancies[0].expectedGrams, 60);
  assert.equal(result.discrepancies[0].submittedGrams, 20);
});
