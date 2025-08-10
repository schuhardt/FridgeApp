
import type { Recipe, PantryItem } from '../types/models';

export function recipeMatchScore(recipe: Recipe, pantry: PantryItem[], now = Date.now()): number {
  const have = recipe.ingredients.filter(ing => pantry.some(p => p.name.toLowerCase() === ing.name.toLowerCase()));
  const missing = recipe.ingredients.length - have.length;
  const soon = pantry.some(p => have.some(h => h.name.toLowerCase() === p.name.toLowerCase() && (p.estExpiryAt - now) < 3*24*60*60*1000));
  const base = have.length / Math.max(1, recipe.ingredients.length);
  const urgency = soon ? 0.1 : 0;
  const penalty = Math.max(0, missing) * 0.05;
  return base + urgency - penalty;
}

export function rankRecipes(recipes: Recipe[], pantry: PantryItem[]): Recipe[] {
  return recipes.slice().sort((a, b) => recipeMatchScore(b, pantry) - recipeMatchScore(a, pantry));
}
