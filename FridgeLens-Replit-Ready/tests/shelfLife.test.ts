
import { estimateExpiry, freshnessScore } from '../src/utils/shelfLife';

test('estimate expiry averages shelf-life when rule exists', () => {
  const acquired = 0;
  const exp = estimateExpiry(acquired, 'Banana', 'pantry');
  const days = exp / (24*60*60*1000);
  expect(days).toBeGreaterThanOrEqual(2);
  expect(days).toBeLessThanOrEqual(5);
});

test('freshness score within 0..100', () => {
  const now = Date.now();
  const score = freshnessScore(now + 3*24*60*60*1000, now);
  expect(score).toBeGreaterThanOrEqual(0);
  expect(score).toBeLessThanOrEqual(100);
});
