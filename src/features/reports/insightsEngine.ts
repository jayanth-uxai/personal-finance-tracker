import type { CategoryBreakdown, InsightItem } from './types'

export const generateInsights = (
  salary: number,
  categoryBreakdown: CategoryBreakdown[],
  totalExpenses: number,
  totalInvested: number,
  investmentTarget: number,
): InsightItem[] => {
  const insights: InsightItem[] = []

  const get = (cat: string) => categoryBreakdown.find((c) => c.category === cat)?.amount ?? 0

  const needsPct = salary > 0 ? (get('needs') / salary) * 100 : 0
  const wantsPct = salary > 0 ? (get('wants') / salary) * 100 : 0

  if (totalExpenses > salary) {
    const over = totalExpenses - salary
    insights.push({
      type: 'overspending',
      message: `You overspent by ₹${Math.round(over).toLocaleString('en-IN')} this month.`,
      severity: 'critical',
    })
  }

  if (needsPct > 50) {
    insights.push({
      type: 'imbalance',
      category: 'needs',
      message: `Needs consumed ${needsPct.toFixed(0)}% of salary. Target is 50%.`,
      severity: 'warning',
    })
  }

  if (wantsPct > 20) {
    const reduce = wantsPct - 20
    insights.push({
      type: 'suggestion',
      category: 'wants',
      message: `You spent ${wantsPct.toFixed(0)}% on lifestyle. Reduce by ${reduce.toFixed(0)}% to hit your 20% target.`,
      severity: 'warning',
    })
  }

  const fixedPct = salary > 0 ? (get('fixed') / salary) * 100 : 0
  if (fixedPct > 30) {
    insights.push({
      type: 'suggestion',
      category: 'fixed',
      message: `Fixed expenses are ${fixedPct.toFixed(0)}% of income. Consider optimising rent/EMIs.`,
      severity: 'info',
    })
  }

  if (totalInvested < investmentTarget) {
    const shortfall = investmentTarget - totalInvested
    insights.push({
      type: 'suggestion',
      message: `Investment target missed by ₹${Math.round(shortfall).toLocaleString('en-IN')}.`,
      severity: 'warning',
    })
  }

  if (insights.length === 0) {
    insights.push({
      type: 'positive',
      message: 'Great month! You stayed within all budget limits.',
      severity: 'info',
    })
  }

  return insights
}
