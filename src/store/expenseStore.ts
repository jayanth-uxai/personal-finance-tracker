import { create } from 'zustand'
import { format } from 'date-fns'
import type { Expense, CreateExpense, UpdateExpense, CategoryTotals } from '@/types/expense.types'
import type { ExpenseCategory } from '@/lib/constants'
import { fetchExpenses, createExpense, updateExpense, deleteExpense } from '@/features/expenses/expenseService'
import { EXPENSE_CATEGORIES } from '@/lib/constants'

type ExpenseState = {
  expenses: Expense[]
  isLoading: boolean
  isMutating: boolean
  error: string | null
  filterMonth: string
  filterCategory: ExpenseCategory | 'all'
  fetchExpenses: (userId: string) => Promise<void>
  addExpense: (userId: string, payload: CreateExpense) => Promise<void>
  editExpense: (id: string, payload: UpdateExpense) => Promise<void>
  removeExpense: (id: string) => Promise<void>
  setFilterMonth: (month: string) => void
  setFilterCategory: (category: ExpenseCategory | 'all') => void
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: [],
  isLoading: false,
  isMutating: false,
  error: null,
  filterMonth: format(new Date(), 'yyyy-MM'),
  filterCategory: 'all',
  fetchExpenses: async (userId) => {
    set({ isLoading: true, error: null })
    try {
      const expenses = await fetchExpenses(userId, get().filterMonth)
      set({ expenses })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },
  addExpense: async (userId, payload) => {
    set({ isMutating: true })
    try {
      const expense = await createExpense(userId, payload)
      set((s) => ({ expenses: [expense, ...s.expenses] }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isMutating: false })
    }
  },
  editExpense: async (id, payload) => {
    set({ isMutating: true })
    try {
      const updated = await updateExpense(id, payload)
      set((s) => ({ expenses: s.expenses.map((e) => (e.id === id ? updated : e)) }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isMutating: false })
    }
  },
  removeExpense: async (id) => {
    set({ isMutating: true })
    try {
      await deleteExpense(id)
      set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isMutating: false })
    }
  },
  setFilterMonth: (filterMonth) => set({ filterMonth }),
  setFilterCategory: (filterCategory) => set({ filterCategory }),
}))

export const selectFilteredExpenses = (state: ExpenseState): Expense[] =>
  state.filterCategory === 'all'
    ? state.expenses
    : state.expenses.filter((e) => e.category === state.filterCategory)

export const selectCategoryTotals = (expenses: Expense[]): CategoryTotals =>
  EXPENSE_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = expenses.filter((e) => e.category === cat).reduce((sum, e) => sum + e.amount, 0)
    return acc
  }, {} as CategoryTotals)
