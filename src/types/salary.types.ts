export type SalaryConfig = {
  id: string
  user_id: string
  monthly_salary: number
  savings_divisor: number
  effective_from: string
  created_at: string
  updated_at: string
}

export type SalaryAllocation = {
  investmentTarget: number
  spendingBudget: number
  needsAmount: number
  wantsAmount: number
  investmentsFromBudget: number
}

export type UpsertSalaryConfig = {
  monthly_salary: number
  savings_divisor: number
}

export const computeAllocation = (salary: number, divisor: number): SalaryAllocation => {
  const investmentTarget = salary / divisor
  const spendingBudget = salary - investmentTarget
  return {
    investmentTarget,
    spendingBudget,
    needsAmount: spendingBudget * 0.5,
    wantsAmount: spendingBudget * 0.3,
    investmentsFromBudget: spendingBudget * 0.2,
  }
}
