export type SalaryConfig = {
  id: string
  user_id: string
  monthly_salary: number
  effective_from: string
  created_at: string
  updated_at: string
}

// Fixed FIRE allocation: 50% Needs / 20% Wants / 30% Investments
export const FIRE_ALLOCATION = {
  needs: 0.5,
  wants: 0.2,
  investments: 0.3,
} as const

export type SalaryAllocation = {
  needs: number
  wants: number
  investments: number
}

export type UpsertSalaryConfig = {
  monthly_salary: number
}

export const computeAllocation = (salary: number): SalaryAllocation => ({
  needs: salary * FIRE_ALLOCATION.needs,
  wants: salary * FIRE_ALLOCATION.wants,
  investments: salary * FIRE_ALLOCATION.investments,
})
