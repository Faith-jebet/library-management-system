import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 for an on-time return', () => {
    const dueDate = new Date('2026-12-10T12:00:00Z');
    const returnDate = new Date('2026-12-10T12:00:00Z');
    expect(calculateFine(dueDate, returnDate, 0.5)).toBe(0);
  });

  it('returns 0 for an early return', () => {
    const dueDate = new Date('2026-12-10T12:00:00Z');
    const returnDate = new Date('2026-12-08T12:00:00Z');
    expect(calculateFine(dueDate, returnDate, 1.0)).toBe(0);
  });

  it('calculates the correct fine for a late return', () => {
    const dueDate = new Date('2026-12-10T12:00:00Z');
    const returnDate = new Date('2026-12-14T12:00:00Z');
    expect(calculateFine(dueDate, returnDate, 0.5)).toBe(2);
  });

  it('rounds partial overdue days up to the next full day', () => {
    const dueDate = new Date('2026-12-10T12:00:00Z');
    const returnDate = new Date('2026-12-11T15:00:00Z');
    expect(calculateFine(dueDate, returnDate, 1.25)).toBe(2.5);
  });
});
