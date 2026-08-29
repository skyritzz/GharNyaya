import { describe, expect, it } from 'vitest'; import { calculateInterest } from './calculator';
describe('calculateInterest', () => {
 it('has zero delay before deadline', () => expect(calculateInterest({committedDate:'2026-05-01', amountPaid:1_000_000, calculationDate:'2026-05-01'}).delayDays).toBe(0));
 it('calculates a leap-year boundary as calendar days', () => expect(calculateInterest({committedDate:'2024-02-28', amountPaid:100000, calculationDate:'2024-03-01'}).delayDays).toBe(2));
 it('adds grace months', () => expect(calculateInterest({committedDate:'2025-01-01', graceMonths:3, amountPaid:1, calculationDate:'2025-04-02'}).delayDays).toBe(1));
 it('uses simple interest', () => expect(calculateInterest({committedDate:'2025-01-01', amountPaid:100000, calculationDate:'2026-01-01'}).interest).toBeCloseTo(10850));
});
