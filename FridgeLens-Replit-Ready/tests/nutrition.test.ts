
import { sumProfiles, gapAnalysis, foodsToCloseGaps, defaultProfile } from '../src/utils/nutrition';

test('sumProfiles adds numbers safely', () => {
  const a = { calories: 100, protein_g: 10 };
  const b = { calories: 50, carbs_g: 20 };
  const out = sumProfiles(a, b);
  expect(out.calories).toBe(150);
  expect(out.protein_g).toBe(10);
  expect(out.carbs_g).toBe(20);
});

test('gapAnalysis computes pct', () => {
  const intake = { calories: 1800, vitamin_d_IU: 200 } as any;
  const goals = { calories: 2000, vitamin_d_IU: 600 };
  const gaps = gapAnalysis(intake, goals);
  expect(gaps.calories.pct).toBeCloseTo(0.9);
  expect(gaps.vitamin_d_IU.pct).toBeCloseTo(0.333, 2);
});

test('foodsToCloseGaps suggests foods for low nutrients', () => {
  const gaps = gapAnalysis({ vitamin_d_IU: 200, iron_mg: 5, potassium_mg: 2000, fiber_g: 10 } as any,
                           { vitamin_d_IU: 600, iron_mg: 18, potassium_mg: 3400, fiber_g: 28 } as any);
  const foods = foodsToCloseGaps(gaps);
  expect(foods.length).toBeGreaterThan(0);
});
