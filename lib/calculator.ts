export const SBI_HIGHEST_MCLR = 0.0885;
export const STATUTORY_RATE = SBI_HIGHEST_MCLR + 0.02;
export type Payment = { date: string; amount: number };
export function addMonths(date: string, months = 0) { const d = new Date(`${date}T00:00:00`); d.setMonth(d.getMonth() + months); return d; }
export function calculateInterest({ committedDate, graceMonths = 0, amountPaid, calculationDate }: { committedDate: string; graceMonths?: number; amountPaid: number; calculationDate: string }) {
 const deadline = addMonths(committedDate, graceMonths); const end = new Date(`${calculationDate}T00:00:00`);
 const delayDays = Math.max(0, Math.floor((end.getTime() - deadline.getTime()) / 86400000));
 return { deadline, delayDays, rate: STATUTORY_RATE, interest: amountPaid * STATUTORY_RATE * delayDays / 365 };
}
