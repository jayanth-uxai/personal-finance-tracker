import { create } from 'zustand'
import type { SalaryConfig, UpsertSalaryConfig } from '@/types/salary.types'
import { fetchLatestSalaryConfig, upsertSalaryConfig } from '@/features/salary/salaryService'

type SalaryState = {
  config: SalaryConfig | null
  isLoading: boolean
  error: string | null
  fetchConfig: (userId: string) => Promise<void>
  saveConfig: (userId: string, payload: UpsertSalaryConfig) => Promise<void>
  clearConfig: () => void
}

export const useSalaryStore = create<SalaryState>((set) => ({
  config: null,
  isLoading: false,
  error: null,
  fetchConfig: async (userId) => {
    set({ isLoading: true, error: null })
    try {
      const config = await fetchLatestSalaryConfig(userId)
      set({ config })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },
  saveConfig: async (userId, payload) => {
    set({ isLoading: true, error: null })
    try {
      const config = await upsertSalaryConfig(userId, payload)
      set({ config })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },
  clearConfig: () => set({ config: null }),
}))
