export function calculateDaysElapsed(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - start.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function updateGoalDaysRemaining(startDate: string, duration: number): number {
  const daysElapsed = calculateDaysElapsed(startDate);
  const daysRemaining = Math.max(0, duration - daysElapsed);
  return daysRemaining;
}
