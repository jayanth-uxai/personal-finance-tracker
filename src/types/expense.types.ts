import type { ExpenseCategory } from '@/lib/constants'

export type Expense = {
  id: string
  user_id: string
  amount: number
  category: ExpenseCategory
  expense_date: string
  notes: string | null
  created_at: string
  updated_at: string
}

export type CreateExpense = {
  amount: number
  category: ExpenseCategory
  expense_date: string
  notes?: string
}

export type UpdateExpense = Partial<CreateExpense>

export type CategoryTotals = Record<ExpenseCategory, number>
