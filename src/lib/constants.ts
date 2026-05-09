export const ALLOCATION = {
  NEEDS_PERCENT: 0.50,
  WANTS_PERCENT: 0.30,
  INVESTMENTS_PERCENT: 0.20,
} as const

export const WARNING_THRESHOLDS = {
  NEEDS: 0.50,
  WANTS: 0.30,
} as const

export const EXPENSE_CATEGORIES = ['needs', 'wants', 'fixed', 'investment'] as const
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number]

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  needs: 'Needs',
  wants: 'Wants',
  fixed: 'Fixed',
  investment: 'Investment',
}
