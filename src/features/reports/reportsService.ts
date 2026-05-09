import { supabase } from '@/lib/supabaseClient'
import { startOfMonth, endOfMonth, format, subMonths } from 'date-fns'
import type { MonthlyReport, InsightItem, CategoryBreakdown, MonthlyTrendPoint } from './types'

export const getMonthlyReport = async (
  userId: string,
  month: number,
  year: number,
): Promise<MonthlyReport | null> => {
  const { data, error } = await supabase
    .from('monthly_reports')
    .select('*')
    .eq('user_id', userId)
    .eq('month', month)
    .eq('year', year)
    .maybeSingle()
  if (error) throw error
  return data as MonthlyReport | null
}

export const getCategoryBreakdown = async (
  userId: string,
  month: number,
  year: number,
): Promise<CategoryBreakdown[]> => {
  const date = new Date(year, month - 1, 1)
  const from = format(startOfMonth(date), 'yyyy-MM-dd')
  const to = format(endOfMonth(date), 'yyyy-MM-dd')
  const { data, error } = await supabase
    .from('expenses')
    .select('category, amount')
    .eq('user_id', userId)
    .gte('expense_date', from)
    .lte('expense_date', to)
  if (error) throw error

  const totals: Record<string, number> = {}
  let grand = 0
  for (const row of data ?? []) {
    totals[row.category] = (totals[row.category] ?? 0) + (row.amount as number)
    grand += row.amount as number
  }

  return Object.entries(totals).map(([category, amount]) => ({
    category,
    amount,
    percentage: grand > 0 ? Math.round((amount / grand) * 100) : 0,
  }))
}

export const getMonthlyTrend = async (userId: string): Promise<MonthlyTrendPoint[]> => {
  const points: MonthlyTrendPoint[] = []
  for (let i = 5; i >= 0; i--) {
    const d = subMonths(new Date(), i)
    const m = d.getMonth() + 1
    const y = d.getFullYear()
    const breakdown = await getCategoryBreakdown(userId, m, y)
    const get = (cat: string) => breakdown.find((c) => c.category === cat)?.amount ?? 0
    points.push({
      label: format(d, 'MMM yy'),
      needs: get('needs'),
      wants: get('wants'),
      fixed: get('fixed'),
      investment: get('investment'),
      total: breakdown.reduce((s, c) => s + c.amount, 0),
    })
  }
  return points
}

export const upsertMonthlyReport = async (
  userId: string,
  report: Omit<MonthlyReport, 'id' | 'user_id' | 'generated_at'>,
): Promise<MonthlyReport> => {
  const { data, error } = await supabase
    .from('monthly_reports')
    .upsert(
      { user_id: userId, ...report, generated_at: new Date().toISOString() },
      { onConflict: 'user_id,month,year' },
    )
    .select()
    .single()
  if (error) throw error
  return data as MonthlyReport
}

export const upsertInsights = async (
  reportId: string,
  userId: string,
  insights: InsightItem[],
): Promise<void> => {
  await supabase.from('report_insights').delete().eq('report_id', reportId)
  if (insights.length === 0) return
  const { error } = await supabase
    .from('report_insights')
    .insert(insights.map((i) => ({ ...i, report_id: reportId, user_id: userId })))
  if (error) throw error
}
