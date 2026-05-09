export type MonthlyReport = {
  id: string
  user_id: string
  month: number
  year: number
  total_income: number
  total_expenses: number
  total_invested: number
  savings_rate: number
  generated_at: string
}

export type InsightItem = {
  type: 'overspending' | 'imbalance' | 'suggestion' | 'positive'
  category?: string
  message: string
  severity: 'info' | 'warning' | 'critical'
}

export type CategoryBreakdown = {
  category: string
  amount: number
  percentage: number
}

export type MonthlyTrendPoint = {
  label: string
  needs: number
  wants: number
  fixed: number
  investment: number
  total: number
}
