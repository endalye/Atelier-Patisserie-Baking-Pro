import crypto from 'node:crypto';
import { Clock } from '../domain/clock.ts';
import {
  ScaleRecipeOptions,
  scaleRecipeFormula,
} from '../domain/scalingEngine.ts';
import { BakeryRepository, PaginatedResult } from '../repositories/bakeryRepository.ts';
import { AppError, RecipeFormula, ScaledBatchResult } from '../types/domain.ts';
import type { AuthPrincipal } from '../auth/authService.ts';

export class RecipeService {
  constructor(
    private readonly repo: BakeryRepository,
    private readonly clock: Clock
  ) {}

  listRecipes(filters: {
    category?: string;
    difficulty?: string;
    q?: string;
    page?: number;
    pageSize?: number;
  }): PaginatedResult<RecipeFormula> {
    const page = Math.max(1, filters.page ?? 1);
    const pageSize = Math.min(100, Math.max(1, filters.pageSize ?? 20));
    return this.repo.listRecipes({
      category: filters.category,
      difficulty: filters.difficulty,
      q: filters.q,
      page,
      pageSize,
    });
  }

  getRecipe(recipeId: string): RecipeFormula {
    const recipe = this.repo.getRecipeById(recipeId);
    if (!recipe) {
      throw new AppError(404, 'NOT_FOUND', `Recipe "${recipeId}" not found.`);
    }
    return recipe;
  }

  scaleRecipe(recipeId: string, options: ScaleRecipeOptions): ScaledBatchResult {
    const recipe = this.getRecipe(recipeId);
    return scaleRecipeFormula(recipe, options);
  }

  createRecipe(
    actor: AuthPrincipal,
    input: Omit<RecipeFormula, 'id' | 'createdAt' | 'updatedAt'>
  ): RecipeFormula {
    if (actor.role !== 'instructor' && actor.role !== 'admin') {
      throw new AppError(
        403,
        'FORBIDDEN',
        'Only instructors or admins can publish new master formulas.'
      );
    }
    const nowIso = this.clock.toIso();
    const recipe: RecipeFormula = {
      ...input,
      id: `rec_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.repo.upsertRecipe(recipe);
    this.repo.insertAuditLog({
      id: `aud_${crypto.randomUUID().slice(0, 12)}`,
      actorUserId: actor.userId,
      actorRole: actor.role,
      action: 'RECIPE_CREATED',
      entityType: 'recipe',
      entityId: recipe.id,
      details: { title: recipe.title, category: recipe.category },
      createdAt: nowIso,
    });
    return recipe;
  }
}
