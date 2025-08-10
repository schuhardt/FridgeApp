
import nutrientsDB from '../data/nutrients.json';
import type { NutritionProfile, Recipe } from '../types/models';

type NutrientsMap = Record<string, Partial<NutritionProfile>>;

export type DailyTotals = NutritionProfile;

export const defaultProfile: NutritionProfile = {
  calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0, sugar_g: 0,
  vitamin_c_mg: 0, vitamin_d_IU: 0, iron_mg: 0, calcium_mg: 0, potassium_mg: 0, omega3_mg: 0
};

export function sumProfiles(a: Partial<NutritionProfile>, b: Partial<NutritionProfile>): NutritionProfile {
  const keys = Object.keys(defaultProfile) as (keyof NutritionProfile)[];
  const out: any = {};
  for (const k of keys) out[k] = (a[k] || 0) + (b[k] || 0);
  return out as NutritionProfile;
}

export function nutrientsForIngredient(name: string): Partial<NutritionProfile> {
  const db = nutrientsDB as unknown as NutrientsMap;
  return db[name] ?? {};
}

export function recipeNutrition(recipe: Recipe): NutritionProfile {
  if (recipe.nutrition) return recipe.nutrition;
  // naive: sum ingredient baseline values (without qty scaling for demo)
  return recipe.ingredients.reduce((acc, ing) => sumProfiles(acc, nutrientsForIngredient(ing.name)), defaultProfile);
}

export type Goals = Partial<NutritionProfile>;

export function gapAnalysis(intake: NutritionProfile, goals: Goals): Record<string, { have: number; target: number; pct: number }> {
  const keys = Object.keys(goals) as (keyof NutritionProfile)[];
  const result: any = {};
  for (const k of keys) {
    const target = goals[k] || 0;
    const have = intake[k] || 0;
    const pct = target ? Math.min(1, have / target) : 1;
    result[k] = { have, target, pct };
  }
  return result;
}

export function foodsToCloseGaps(gaps: Record<string, { have: number; target: number; pct: number }>, max = 5): string[] {
  // trivial heuristic: map key nutrients to canonical foods
  const suggestions: string[] = [];
  if (gaps.vitamin_d_IU && gaps.vitamin_d_IU.pct < 0.8) suggestions.push('Sardines');
  if (gaps.iron_mg && gaps.iron_mg.pct < 0.8) suggestions.push('Lentils', 'Kale');
  if (gaps.potassium_mg && gaps.potassium_mg.pct < 0.8) suggestions.push('Banana');
  if (gaps.fiber_g && gaps.fiber_g.pct < 0.8) suggestions.push('Broccoli', 'Oats');
  return Array.from(new Set(suggestions)).slice(0, max);
}
