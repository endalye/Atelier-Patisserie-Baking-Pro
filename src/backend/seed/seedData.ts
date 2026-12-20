import { Clock } from '../domain/clock.ts';
import { BakeryRepository } from '../repositories/bakeryRepository.ts';
import {
  CurriculumLesson,
  CurriculumModule,
  RecipeFormula,
  StageTargetSpec,
} from '../types/domain.ts';

function buildStandardBreadStages(
  bulkMinutes: number,
  proofMinutes: number,
  bakeMinutes: number,
  ovenTempC: number
): StageTargetSpec[] {
  return [
    {
      stage: 'MISE_EN_PLACE',
      targetDurationMinutes: 15,
      minDurationMinutes: 5,
      maxDurationMinutes: 35,
      targetAmbientTempC: 22,
      requiredActions: ['verify_scaling', 'calibrate_scale'],
      interventionCheckpoints: [
        {
          id: 'mise_temp_check',
          atFraction: 0.7,
          actionType: 'calibrate_scale',
          message: 'Verify flour, water, and room temperatures for Desired Dough Temperature (DDT) math.',
          severity: 'info',
        },
      ],
      sopSummary: 'Weigh all ingredients using baker percentages; verify water temperature for target DDT.',
    },
    {
      stage: 'MIXING_AUTOLYSE',
      targetDurationMinutes: 35,
      minDurationMinutes: 15,
      maxDurationMinutes: 60,
      targetAmbientTempC: 23,
      targetDoughTempC: 25,
      requiredActions: ['autolyse_rest', 'windowpane_check'],
      interventionCheckpoints: [
        {
          id: 'autolyse_salt_add',
          atFraction: 0.65,
          actionType: 'windowpane_check',
          message: 'Autolyse complete: incorporate salt and levain/yeast and perform windowpane check.',
          severity: 'info',
        },
      ],
      sopSummary: 'Hydrate flour 30 min, add salt & leavening, mix to cohesive medium gluten development at 24–26 °C.',
    },
    {
      stage: 'BULK_FERMENTATION',
      targetDurationMinutes: bulkMinutes,
      minDurationMinutes: Math.round(bulkMinutes * 0.78),
      maxDurationMinutes: Math.round(bulkMinutes * 1.25),
      targetAmbientTempC: 25,
      targetDoughTempC: 25,
      targetHumidityPct: 75,
      requiredActions: ['fold_1', 'fold_2', 'fold_3'],
      interventionCheckpoints: [
        {
          id: 'bulk_fold_1',
          atFraction: 0.2,
          actionType: 'fold_1',
          message: 'Intervention Window: Perform Stretch & Fold #1 to organize gluten alignment.',
          severity: 'warning',
        },
        {
          id: 'bulk_fold_2',
          atFraction: 0.45,
          actionType: 'fold_2',
          message: 'Intervention Window: Perform Coil Fold #2; check dough elasticity and temperature.',
          severity: 'warning',
        },
        {
          id: 'bulk_fold_3',
          atFraction: 0.7,
          actionType: 'fold_3',
          message: 'Final Bulk Fold #3: verify +45% aeration rise before bench transition.',
          severity: 'critical',
        },
      ],
      sopSummary: 'Bulk ferment at 24–26 °C with three spaced folds until 45–55% rise and domed perimeter.',
    },
    {
      stage: 'DIVIDING_PRESHAPING',
      targetDurationMinutes: 25,
      minDurationMinutes: 10,
      maxDurationMinutes: 45,
      targetAmbientTempC: 22,
      requiredActions: ['scale_portions', 'bench_rest'],
      interventionCheckpoints: [
        {
          id: 'bench_rest_check',
          atFraction: 0.75,
          actionType: 'bench_rest',
          message: 'Bench rest complete: proceed to final tight boule/batard shaping.',
          severity: 'info',
        },
      ],
      sopSummary: 'Divide accurately on lightly floured bench, preshape gently, bench rest 15–20 min, then final shape.',
    },
    {
      stage: 'PROOFING',
      targetDurationMinutes: proofMinutes,
      minDurationMinutes: Math.round(proofMinutes * 0.78),
      maxDurationMinutes: Math.round(proofMinutes * 1.25),
      targetAmbientTempC: 26,
      targetDoughTempC: 25,
      targetHumidityPct: 78,
      requiredActions: ['poke_test'],
      interventionCheckpoints: [
        {
          id: 'proof_poke_window',
          atFraction: 0.85,
          actionType: 'poke_test',
          message: 'Proofing Check Window: Perform finger-poke test and preheat deck/steam generator.',
          severity: 'critical',
        },
      ],
      sopSummary: 'Proof covered at 75–80% humidity until dough springs back slowly by half on gentle poke.',
    },
    {
      stage: 'BAKING',
      targetDurationMinutes: bakeMinutes,
      minDurationMinutes: Math.round(bakeMinutes * 0.82),
      maxDurationMinutes: Math.round(bakeMinutes * 1.18),
      targetAmbientTempC: 24,
      targetOvenDeckTempC: ovenTempC,
      requiredActions: ['score_and_steam', 'vent_steam'],
      interventionCheckpoints: [
        {
          id: 'bake_vent_steam',
          atFraction: 0.45,
          actionType: 'vent_steam',
          message: 'Oven Spring Complete: Vent steam damper to develop thin crisp mahogany crust.',
          severity: 'warning',
        },
        {
          id: 'bake_pull_alert',
          atFraction: 0.95,
          actionType: 'check_core_temp',
          message: 'Bake Pull Alert: Verify 96 °C internal crumb temp and pull loaves immediately.',
          severity: 'critical',
        },
      ],
      sopSummary: 'Score cleanly at 30°, load with steam for first 15 min, vent steam and finish to deep caramel crust.',
    },
    {
      stage: 'COOLING',
      targetDurationMinutes: 45,
      minDurationMinutes: 25,
      maxDurationMinutes: 120,
      targetAmbientTempC: 21,
      requiredActions: ['wire_rack_cool'],
      interventionCheckpoints: [
        {
          id: 'cool_set_alert',
          atFraction: 0.85,
          actionType: 'wire_rack_cool',
          message: 'Crumb structure stabilized below 32 °C; ready for sensory evaluation.',
          severity: 'info',
        },
      ],
      sopSummary: 'Cool undisturbed on perforated wire rack to allow starch retrogradation and moisture equilibration.',
    },
    {
      stage: 'QUALITY_EVALUATION',
      targetDurationMinutes: 10,
      minDurationMinutes: 1,
      maxDurationMinutes: 30,
      targetAmbientTempC: 21,
      requiredActions: ['sensory_score'],
      interventionCheckpoints: [],
      sopSummary: 'Evaluate crust blister, ear symmetry, open honeycomb crumb, aroma, and acidity balance.',
    },
  ];
}

export function buildSeedRecipes(nowIso: string): RecipeFormula[] {
  const sourdoughStages = buildStandardBreadStages(180, 90, 38, 245);

  const croissantStages: StageTargetSpec[] = [
    ...buildStandardBreadStages(60, 120, 18, 195).map((s) => {
      if (s.stage === 'BULK_FERMENTATION') {
        return {
          ...s,
          targetAmbientTempC: 22,
          targetDoughTempC: 23,
          requiredActions: ['chill_detrempe'],
          interventionCheckpoints: [
            {
              id: 'croissant_chill',
              atFraction: 0.75,
              actionType: 'chill_detrempe',
              message: 'Chill détrempe to 3 °C before butter lock-in to prevent butter smear.',
              severity: 'critical' as const,
            },
          ],
          sopSummary: 'Short bulk fermentation, degas, wrap flat, and chill thoroughly to 3 °C.',
        };
      }
      if (s.stage === 'DIVIDING_PRESHAPING') {
        return {
          ...s,
          targetDurationMinutes: 50,
          minDurationMinutes: 30,
          maxDurationMinutes: 80,
          targetAmbientTempC: 16,
          requiredActions: ['butter_lock_in', 'book_turn', 'letter_turn', 'cut_triangles'],
          interventionCheckpoints: [
            {
              id: 'croissant_turns',
              atFraction: 0.6,
              actionType: 'letter_turn',
              message: 'Keep dough below 12 °C during turns; rest 30 min chilled between folds.',
              severity: 'warning' as const,
            },
          ],
          sopSummary: 'Lock in 84% dry butter at 14 °C, execute book + letter turns, sheet to 3.5 mm and cut triangles.',
        };
      }
      if (s.stage === 'PROOFING') {
        return {
          ...s,
          targetDurationMinutes: 120,
          minDurationMinutes: 95,
          maxDurationMinutes: 145,
          targetAmbientTempC: 26,
          targetDoughTempC: 25,
          targetHumidityPct: 78,
          requiredActions: ['jiggle_test', 'egg_wash'],
          interventionCheckpoints: [
            {
              id: 'croissant_jiggle',
              atFraction: 0.85,
              actionType: 'jiggle_test',
              message: 'Proof Check: Croissants must wobble gently without melted butter pooling (< 27 °C!).',
              severity: 'critical' as const,
            },
          ],
          sopSummary: 'Proof strictly at 25–26 °C / 78% RH until layers visibly separate and jiggle.',
        };
      }
      if (s.stage === 'BAKING') {
        return {
          ...s,
          requiredActions: ['egg_wash_load'],
          interventionCheckpoints: [
            {
              id: 'croissant_pull',
              atFraction: 0.9,
              actionType: 'egg_wash_load',
              message: 'Bake Pull Alert: Deep chestnut-gold caramelized layers ready in 2 minutes.',
              severity: 'critical' as const,
            },
          ],
        };
      }
      return s;
    }),
  ];

  const chouxStages: StageTargetSpec[] = buildStandardBreadStages(10, 10, 32, 200).map((s) => {
    if (s.stage === 'MIXING_AUTOLYSE') {
      return {
        ...s,
        targetDurationMinutes: 18,
        minDurationMinutes: 10,
        maxDurationMinutes: 30,
        targetDoughTempC: 55,
        requiredActions: ['cook_panade', 'emulsify_eggs'],
        interventionCheckpoints: [
          {
            id: 'choux_panade',
            atFraction: 0.45,
            actionType: 'cook_panade',
            message: 'Dry panade on stove until thin film coats pan and dough reaches 75 °C; cool to 55 °C before adding eggs.',
            severity: 'critical' as const,
          },
        ],
        sopSummary: 'Boil liquid/butter, gelatinize flour panade, cool slightly, and beat eggs in gradually to V-ribbon drop.',
      };
    }
    if (s.stage === 'BULK_FERMENTATION') {
      return {
        ...s,
        targetDurationMinutes: 15,
        minDurationMinutes: 5,
        maxDurationMinutes: 30,
        requiredActions: ['rest_batter'],
        interventionCheckpoints: [],
        sopSummary: 'Rest piped choux batter briefly for clean hydration absorption.',
      };
    }
    if (s.stage === 'DIVIDING_PRESHAPING') {
      return {
        ...s,
        requiredActions: ['pipe_uniform_shells'],
        interventionCheckpoints: [],
        sopSummary: 'Pipe uniform 4 cm domes onto perforated Silpat using 12 mm plain tip; smooth peaks with damp finger.',
      };
    }
    if (s.stage === 'PROOFING') {
      return {
        ...s,
        targetDurationMinutes: 10,
        minDurationMinutes: 1,
        maxDurationMinutes: 20,
        targetHumidityPct: 70,
        requiredActions: ['craquelin_top'],
        interventionCheckpoints: [],
        sopSummary: 'Apply chilled craquelin discs or light egg wash immediately prior to oven loading.',
      };
    }
    return s;
  });

  return [
    {
      id: 'rec_country_sourdough',
      slug: 'country-sourdough-boule',
      title: 'Country Sourdough Boule (Pain de Campagne)',
      category: 'Breads & Viennoiserie',
      difficulty: 'intermediate',
      baseBatchGrams: 1970,
      basePortions: 2,
      portionName: '985 g artisan boules',
      targetHydrationPct: 76.2,
      targetDesiredDoughTempC: 25,
      targetOvenTempC: 245,
      ingredients: [
        {
          id: 'ing_bread_flour',
          name: 'Strong bread flour (T65)',
          role: 'flour',
          grams: 850,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 1,
          isCore: true,
        },
        {
          id: 'ing_whole_wheat',
          name: 'Stoneground whole wheat flour',
          role: 'flour',
          grams: 150,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 1,
        },
        {
          id: 'ing_water',
          name: 'Filtered water',
          role: 'water',
          grams: 750,
          unit: 'ml',
          waterContentRatio: 1,
          flourContentRatio: 0,
        },
        {
          id: 'ing_levain',
          name: 'Active liquid levain (100% hydration)',
          role: 'levain',
          grams: 200,
          unit: 'g',
          waterContentRatio: 0.5,
          flourContentRatio: 0.5,
        },
        {
          id: 'ing_salt',
          name: 'Fine sea salt',
          role: 'salt',
          grams: 20,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
      ],
      substitutions: [
        {
          fromIngredientId: 'ing_levain',
          toIngredientName: '100% Hydration Poolish (0.2% instant yeast)',
          toRole: 'levain',
          weightMultiplier: 1.0,
          waterContentRatio: 0.5,
          flourContentRatio: 0.5,
          note: 'Maintains identical flour/water contribution while accelerating fermentation by ~20%.',
        },
        {
          fromIngredientId: 'ing_bread_flour',
          toIngredientName: 'All-purpose flour + 2% vital wheat gluten',
          toRole: 'flour',
          weightMultiplier: 1.0,
          waterContentRatio: 0,
          flourContentRatio: 1,
          note: 'Restores 12.5% protein strength for open-crumb fermentation.',
        },
      ],
      stageSpecs: sourdoughStages,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'rec_classic_croissants',
      slug: 'laminated-butter-croissants',
      title: 'Classic Laminated Butter Croissants',
      category: 'Pastries & Laminated Doughs',
      difficulty: 'master',
      baseBatchGrams: 1179,
      basePortions: 12,
      portionName: 'croissants',
      targetHydrationPct: 51.3,
      targetDesiredDoughTempC: 23,
      targetOvenTempC: 195,
      ingredients: [
        {
          id: 'ing_croissant_flour',
          name: 'Strong bread flour & T55 blend',
          role: 'flour',
          grams: 500,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 1,
          isCore: true,
        },
        {
          id: 'ing_milk',
          name: 'Cold whole milk',
          role: 'milk',
          grams: 260,
          unit: 'ml',
          waterContentRatio: 0.87,
          flourContentRatio: 0,
        },
        {
          id: 'ing_sugar',
          name: 'Caster sugar',
          role: 'sugar',
          grams: 55,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
        {
          id: 'ing_fresh_yeast',
          name: 'Fresh baker yeast',
          role: 'yeast_fresh',
          grams: 21,
          unit: 'g',
          waterContentRatio: 0.7,
          flourContentRatio: 0,
        },
        {
          id: 'ing_salt',
          name: 'Fine salt',
          role: 'salt',
          grams: 10,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
        {
          id: 'ing_detrempe_butter',
          name: 'Unsalted butter (détrempe)',
          role: 'butter',
          grams: 50,
          unit: 'g',
          waterContentRatio: 0.16,
          flourContentRatio: 0,
        },
        {
          id: 'ing_tourage_butter',
          name: 'Dry tourage butter sheet (84% fat)',
          role: 'butter',
          grams: 283,
          unit: 'g',
          waterContentRatio: 0.0,
          flourContentRatio: 0,
        },
      ],
      substitutions: [
        {
          fromIngredientId: 'ing_fresh_yeast',
          toIngredientName: 'Instant dry yeast',
          toRole: 'yeast_instant',
          weightMultiplier: 0.35,
          waterContentRatio: 0,
          flourContentRatio: 0,
          note: 'Instant yeast is scaled to 35% of fresh yeast weight; hydrate briefly in cold milk.',
        },
        {
          fromIngredientId: 'ing_milk',
          toIngredientName: 'Unsweetened barista oat milk',
          toRole: 'milk',
          weightMultiplier: 1.0,
          waterContentRatio: 0.88,
          flourContentRatio: 0,
          note: 'Plant-based dairy swap preserving ~88% water contribution.',
        },
      ],
      stageSpecs: croissantStages,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'rec_pate_a_choux',
      slug: 'pate-a-choux-shells',
      title: 'Pâte à Choux (Choux Pastry Shells)',
      category: 'Choux & Confections',
      difficulty: 'foundational',
      baseBatchGrams: 710,
      basePortions: 24,
      portionName: 'choux puffs',
      targetHydrationPct: 246.7,
      targetDesiredDoughTempC: 55,
      targetOvenTempC: 200,
      ingredients: [
        {
          id: 'ing_water',
          name: 'Water',
          role: 'water',
          grams: 125,
          unit: 'ml',
          waterContentRatio: 1,
          flourContentRatio: 0,
        },
        {
          id: 'ing_milk',
          name: 'Whole milk',
          role: 'milk',
          grams: 125,
          unit: 'ml',
          waterContentRatio: 0.87,
          flourContentRatio: 0,
        },
        {
          id: 'ing_butter',
          name: 'Unsalted butter',
          role: 'butter',
          grams: 110,
          unit: 'g',
          waterContentRatio: 0.16,
          flourContentRatio: 0,
        },
        {
          id: 'ing_flour',
          name: 'Pastry flour (T55)',
          role: 'flour',
          grams: 150,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 1,
          isCore: true,
        },
        {
          id: 'ing_eggs',
          name: 'Whole eggs (beaten)',
          role: 'egg',
          grams: 195,
          unit: 'g',
          waterContentRatio: 0.74,
          flourContentRatio: 0,
        },
        {
          id: 'ing_salt',
          name: 'Fine salt',
          role: 'salt',
          grams: 5,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
      ],
      substitutions: [
        {
          fromIngredientId: 'ing_butter',
          toIngredientName: 'Vegan pastry block (80% fat)',
          toRole: 'butter',
          weightMultiplier: 1.0,
          waterContentRatio: 0.18,
          flourContentRatio: 0,
          note: 'Maintains steam-lift emulsion during panade cooking.',
        },
      ],
      stageSpecs: chouxStages,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'rec_brioche_nanterre',
      slug: 'brioche-nanterre',
      title: 'Brioche Nanterre (Enriched Yeast Loaf)',
      category: 'Breads & Viennoiserie',
      difficulty: 'intermediate',
      baseBatchGrams: 1166,
      basePortions: 2,
      portionName: 'loaf tins',
      targetHydrationPct: 50.6,
      targetDesiredDoughTempC: 24,
      targetOvenTempC: 185,
      ingredients: [
        {
          id: 'ing_flour',
          name: 'Strong bread flour',
          role: 'flour',
          grams: 500,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 1,
          isCore: true,
        },
        {
          id: 'ing_eggs',
          name: 'Cold whole eggs',
          role: 'egg',
          grams: 250,
          unit: 'g',
          waterContentRatio: 0.74,
          flourContentRatio: 0,
        },
        {
          id: 'ing_milk',
          name: 'Cold whole milk',
          role: 'milk',
          grams: 50,
          unit: 'ml',
          waterContentRatio: 0.87,
          flourContentRatio: 0,
        },
        {
          id: 'ing_sugar',
          name: 'Caster sugar',
          role: 'sugar',
          grams: 60,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
        {
          id: 'ing_yeast',
          name: 'Instant osmotolerant yeast',
          role: 'yeast_instant',
          grams: 8,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
        {
          id: 'ing_salt',
          name: 'Fine salt',
          role: 'salt',
          grams: 10,
          unit: 'g',
          waterContentRatio: 0,
          flourContentRatio: 0,
        },
        {
          id: 'ing_butter',
          name: 'Cool plasticized butter (82% fat)',
          role: 'butter',
          grams: 288,
          unit: 'g',
          waterContentRatio: 0.16,
          flourContentRatio: 0,
        },
      ],
      substitutions: [],
      stageSpecs: buildStandardBreadStages(120, 105, 32, 185),
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
}

export const SEED_CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'mod_formulation',
    orderIndex: 1,
    title: 'Baker Mathematics, Hydration & DDT Control',
    description: 'Master true hydration ratios, ingredient substitutions, and thermal mixing balance.',
    competencyArea: 'Scaling & Formulation',
  },
  {
    id: 'mod_fermentation',
    orderIndex: 2,
    title: 'Artisan Levain Fermentation & Gluten Architecture',
    description: 'Manage Q10 fermentation kinetics, coil folds, and enzymatic proofing windows.',
    competencyArea: 'Fermentation & Gluten',
  },
  {
    id: 'mod_viennoiserie',
    orderIndex: 3,
    title: 'Laminated Viennoiserie & Enriched Doughs',
    description: 'Control butter plasticity, tourage layers, proofer humidity, and baking caramelization.',
    competencyArea: 'Baking & Lamination',
  },
  {
    id: 'mod_troubleshooting',
    orderIndex: 4,
    title: 'Choux, Steam Physics & Fault Diagnostics',
    description: 'Diagnose and remediate live production anomalies under exam pressure.',
    competencyArea: 'Fault Remediation',
  },
];

export const SEED_CURRICULUM_LESSONS: CurriculumLesson[] = [
  {
    id: 'lesson-bakers-math',
    moduleId: 'mod_formulation',
    orderIndex: 1,
    title: 'Dynamic Batch Scaling & Baker Percentages',
    summary: 'Scale formulas from 1x to 50x while preserving salt and yeast ratios.',
    recipeId: 'rec_country_sourdough',
    passingScore: 80,
    estimatedMinutes: 30,
  },
  {
    id: 'lesson-ddt-hydration',
    moduleId: 'mod_formulation',
    orderIndex: 2,
    title: 'Desired Dough Temperature (DDT) & Thermal Mixing',
    summary: 'Balance flour, room, and water temperatures to hit exact 25 °C final dough temperature.',
    recipeId: 'rec_country_sourdough',
    passingScore: 75,
    estimatedMinutes: 45,
  },
  {
    id: 'lesson-bulk-fermentation',
    moduleId: 'mod_fermentation',
    orderIndex: 1,
    title: 'Bulk Fermentation & Timed Gluten Folds',
    summary: 'Execute stretch/coil folds inside intervention windows and judge aeration volume.',
    recipeId: 'rec_country_sourdough',
    passingScore: 75,
    estimatedMinutes: 180,
  },
  {
    id: 'lesson-proofing-control',
    moduleId: 'mod_viennoiserie',
    orderIndex: 1,
    title: 'Laminated Croissant Proofing & Humidity Discipline',
    summary: 'Prevent butter melt-out and skinning during high-humidity proofer stages.',
    recipeId: 'rec_classic_croissants',
    passingScore: 80,
    estimatedMinutes: 150,
  },
  {
    id: 'lesson-baking-steam',
    moduleId: 'mod_troubleshooting',
    orderIndex: 1,
    title: 'Hearth Deck Calibration & Steam Vent Timing',
    summary: 'Coordinate steam injection and venting for maximum oven spring and blistered crust.',
    recipeId: 'rec_pate_a_choux',
    passingScore: 75,
    estimatedMinutes: 45,
  },
  {
    id: 'lesson-fault-troubleshooting',
    moduleId: 'mod_troubleshooting',
    orderIndex: 2,
    title: 'Fault Injection Lab: Live Proofer & Starter Recovery',
    summary: 'Mitigate injected thermal and microbial faults mid-batch without losing loaf structure.',
    recipeId: 'rec_country_sourdough',
    passingScore: 75,
    estimatedMinutes: 90,
  },
];

export const SEED_INTERACTIVE_SCENARIOS = {
  happyPathSourdough: {
    id: 'scenario_happy_sourdough',
    title: 'Happy Path: Country Sourdough Boule (2x Batch)',
    recipeId: 'rec_country_sourdough',
    lessonId: 'lesson-bulk-fermentation',
    expectedOutcome: 'Score >= 95, passed = true, zero mistakes',
  },
  overproofedCroissantMistake: {
    id: 'scenario_overproofed_croissant',
    title: 'Mistake Scenario: Over-Proofed & Dry Proofer Croissants',
    recipeId: 'rec_classic_croissants',
    lessonId: 'lesson-proofing-control',
    expectedOutcome: 'Detects OVER_PROOFED + LOW_HUMIDITY_SKINNING, emits remediation links',
  },
  faultInjectedChouxLab: {
    id: 'scenario_fault_choux',
    title: 'Fault Injection Lab: Deck Temperature Drop on Choux Pastry',
    recipeId: 'rec_pate_a_choux',
    lessonId: 'lesson-baking-steam',
    expectedOutcome: 'Instructor injects OVEN_ELEMENT_DRIFT (-25 °C); trainee adjusts deck or gets WRONG_OVEN_TEMP',
  },
};

export function seedBakeryDatabase(repo: BakeryRepository, clock: Clock): void {
  const nowIso = clock.toIso();
  const recipes = buildSeedRecipes(nowIso);
  for (const r of recipes) {
    repo.upsertRecipe(r);
  }
  for (const m of SEED_CURRICULUM_MODULES) {
    repo.upsertModule(m);
  }
  for (const l of SEED_CURRICULUM_LESSONS) {
    repo.upsertLesson(l);
  }

  // Seed default system instructor (not usable with password login unless explicitly provisioned via admin/Firebase)
  if (!repo.getUserById('usr_seed_instructor')) {
    repo.upsertUser({
      id: 'usr_seed_instructor',
      email: 'chef.instructor@atelierpatisserie.local',
      displayName: 'Chef Endale Tsegaye (Master Instructor)',
      role: 'instructor',
      firebaseUid: null,
      passwordHash: null,
      createdAt: nowIso,
      updatedAt: nowIso,
    });
  }

  if (!repo.getCohortById('coh_2026_artisan')) {
    repo.upsertCohort({
      id: 'coh_2026_artisan',
      name: 'Cohort 2026-A: Artisan Bread & Viennoiserie',
      code: 'CMPC-2026A',
      instructorId: 'usr_seed_instructor',
      startDate: '2026-09-01',
      endDate: '2026-12-20',
      createdAt: nowIso,
    });
  }
}
