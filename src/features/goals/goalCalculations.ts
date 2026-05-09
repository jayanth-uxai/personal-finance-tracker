import { differenceInCalendarMonths, startOfToday } from 'date-fns'

export const monthsRemaining = (targetDate: string): number =>
  Math.max(0, differenceInCalendarMonths(new Date(targetDate), startOfToday()))

export const monthlyRequired = (
  targetAmount: number,
  currentSaved: number,
  targetDate: string,
): number => {
  const remaining = Math.max(0, targetAmount - currentSaved)
  const months = monthsRemaining(targetDate)
  return months <= 0 ? remaining : remaining / months
}

export const weeklyRequired = (monthly: number): number => monthly / 4.33

export const progressPercent = (currentSaved: number, targetAmount: number): number =>
  Math.min(100, Math.floor((currentSaved / targetAmount) * 100))
