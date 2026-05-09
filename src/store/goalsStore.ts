import { create } from 'zustand'
import type { Goal, CreateGoal } from '@/features/goals/types'
import { getGoals, createGoal, updateGoal, deleteGoal, addContribution } from '@/features/goals/goalsService'
import { monthlyRequired } from '@/features/goals/goalCalculations'

type GoalsState = {
  items: Goal[]
  isLoading: boolean
  isSubmitting: boolean
  error: string | null
  loadGoals: (userId: string) => Promise<void>
  addGoal: (userId: string, payload: CreateGoal) => Promise<void>
  editGoal: (id: string, payload: Partial<CreateGoal>) => Promise<void>
  removeGoal: (id: string) => Promise<void>
  logContribution: (goalId: string, userId: string, amount: number, date: string, notes?: string) => Promise<void>
}

export const useGoalsStore = create<GoalsState>((set) => ({
  items: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
  loadGoals: async (userId) => {
    set({ isLoading: true, error: null })
    try {
      set({ items: await getGoals(userId) })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },
  addGoal: async (userId, payload) => {
    set({ isSubmitting: true })
    try {
      const goal = await createGoal(userId, payload)
      set((s) => ({ items: [...s.items, goal] }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isSubmitting: false })
    }
  },
  editGoal: async (id, payload) => {
    set({ isSubmitting: true })
    try {
      const updated = await updateGoal(id, payload)
      set((s) => ({ items: s.items.map((g) => (g.id === id ? updated : g)) }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isSubmitting: false })
    }
  },
  removeGoal: async (id) => {
    set({ isSubmitting: true })
    try {
      await deleteGoal(id)
      set((s) => ({ items: s.items.filter((g) => g.id !== id) }))
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isSubmitting: false })
    }
  },
  logContribution: async (goalId, userId, amount, date, notes) => {
    set({ isSubmitting: true })
    try {
      await addContribution(goalId, userId, amount, date, notes)
      const items = await getGoals(userId)
      set({ items })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isSubmitting: false })
    }
  },
}))

export const selectTotalMonthlyGoalBurden = (goals: Goal[]): number =>
  goals.reduce(
    (sum, g) => sum + monthlyRequired(g.target_amount, g.current_saved, g.target_date),
    0,
  )
