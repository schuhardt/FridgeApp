
import shelfLife from '../data/shelfLife.json';
import type { PantryItem, StorageLocation } from '../types/models';

type Rule = { name: string; location: StorageLocation; days_min: number; days_max: number };

export function estimateExpiry(acquiredAtMs: number, itemName: string, storage: StorageLocation): number {
  const rule = (shelfLife as Rule[]).find(r => r.name.toLowerCase().includes(itemName.toLowerCase()) && r.location === storage);
  const avgDays = rule ? (rule.days_min + rule.days_max) / 2 : 5; // fallback 5 days
  return acquiredAtMs + avgDays * 24 * 60 * 60 * 1000;
}

export function freshnessScore(estExpiryAt: number, now = Date.now()): number {
  const daysLeft = (estExpiryAt - now) / (24 * 60 * 60 * 1000);
  const score = Math.max(0, Math.min(100, Math.round((daysLeft / 7) * 100)));
  return score;
}
