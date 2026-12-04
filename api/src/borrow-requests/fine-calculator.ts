const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 0.5,
): number {
  const diffMs = returnDate.getTime() - dueDate.getTime();
  if (diffMs <= 0 || ratePerDay <= 0) {
    return 0;
  }

  const overdueDays = Math.ceil(diffMs / MS_PER_DAY);
  return Math.round(overdueDays * ratePerDay * 100) / 100;
}
