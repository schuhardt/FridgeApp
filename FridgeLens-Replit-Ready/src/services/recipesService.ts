
import { USE_MOCK, MOCK_API_BASE } from '../lib/config';
import type { Recipe } from '../types/models';

export async function fetchRecipes(): Promise<Recipe[]> {
  if (USE_MOCK) {
    const res = await fetch(`${MOCK_API_BASE}/recipes`);
    return await res.json();
  }
  // TODO: fetch from Firestore/your API
  return [];
}
