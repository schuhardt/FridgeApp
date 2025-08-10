
import { USE_MOCK, MOCK_API_BASE } from '../lib/config';
import type { PantryItem, StorageLocation } from '../types/models';
import { estimateExpiry, freshnessScore } from '../utils/shelfLife';

let inMemoryPantry: PantryItem[] = [];

export async function addPantryItem(name: string, qty: number, storage: StorageLocation): Promise<PantryItem> {
  const acquired = Date.now();
  const est = estimateExpiry(acquired, name, storage);
  const item: PantryItem = {
    id: Math.random().toString(36).slice(2),
    name, qty, storage,
    acquiredAt: acquired,
    estExpiryAt: est,
    freshnessScore: freshnessScore(est),
    source: 'manual',
    confidence: 1
  };
  inMemoryPantry.push(item);
  return item;
}

export async function listPantry(): Promise<PantryItem[]> {
  return inMemoryPantry.slice();
}

export async function removePantryItem(id: string): Promise<void> {
  inMemoryPantry = inMemoryPantry.filter(p => p.id !== id);
}

// TODO: swap to Firestore CRUD when USE_MOCK === false
