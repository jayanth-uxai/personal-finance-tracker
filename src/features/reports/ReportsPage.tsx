import { useEffect, useState } from 'react'
import { format, subMonths, addMonths } from 'date-fns'
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend,
  type PieLabelRenderProps,
} from 'recharts'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { useAuthStore } from '@/store/authStore'
import { useSalaryStore } from '@/store/salaryStore'
import { computeAllocation } from '@/types/salary.types'
import {
  getCategoryBreakdown,
  getMonthlyReport,
  getMonthlyTrend,
  upsertInsights,
  upsertMonthlyReport,
} from './reportsService'
import { generateInsights } from './insightsEngine'
import { ReportPDFDocument } from './ReportPDFDocument'
import { formatCurrency } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { CategoryBreakdown, InsightItem, MonthlyReport, MonthlyTrendPoint } from './types'

const PIE_COLORS = ['#3b82f6', '#f59e0b', '#6366f1', '#10b981']

const SEVERITY_VARIANT: Record<string, 'destructive' | 'secondary' | 'outline'> = {
  critical: 'destructive',
  warning: 'secondary',
  info: 'outline',
}

export const ReportsPage = () => {
  const { user } = useAuthStore()
  const { config, fetchConfig } = useSalaryStore()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [report, setReport] = useState<MonthlyReport | null>(null)
  const [breakdown, setBreakdown] = useState<CategoryBreakdown[]>([])
  const [insights, setInsights] = useState<InsightItem[]>([])
  const [trend, setTrend] = useState<MonthlyTrendPoint[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const month = selectedDate.getMonth() + 1
  const year = selectedDate.getFullYear()

  useEffect(() => {
    if (user) fetchConfig(user.id)
  }, [user, fetchConfig])

  useEffect(() => {
    if (!user) return
    setIsLoading(true)
    Promise.all([
      getMonthlyReport(user.id, month, year),
      getCategoryBreakdown(user.id, month, year),
      getMonthlyTrend(user.id),
    ])
      .then(([r, bd, tr]) => {
        setReport(r)
        setBreakdown(bd)
        setTrend(tr)
      })
      .finally(() => setIsLoading(false))
  }, [user, month, year])

  const handleGenerate = async () => {
    if (!user || !config) return
    setIsGenerating(true)
    try {
      const alloc = computeAllocation(config.monthly_salary, config.savings_divisor)
      const totalExpenses = breakdown.reduce((s, c) => s + c.amount, 0)
      const totalInvested = breakdown.find((c) => c.category === 'investment')?.amount ?? 0
      const savingsRate =
        config.monthly_salary > 0
          ? ((config.monthly_salary - totalExpenses) / config.monthly_salary) * 100
          : 0

      const newReport = await upsertMonthlyReport(user.id, {
        month,
        year,
        total_income: config.monthly_salary,
        total_expenses: totalExpenses,
        total_invested: totalInvested,
        savings_rate: Math.max(0, savingsRate),
      })

      const newInsights = generateInsights(
        config.monthly_salary,
        breakdown,
        totalExpenses,
        totalInvested,
        alloc.investmentTarget,
      )
      await upsertInsights(newReport.id, user.id, newInsights)
      setReport(newReport)
      setInsights(newInsights)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-2xl font-semibold">Monthly Report</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setSelectedDate(subMonths(selectedDate, 1))}>←</Button>
          <span className="font-medium w-32 text-center">{format(selectedDate, 'MMMM yyyy')}</span>
          <Button variant="outline" size="sm" onClick={() => setSelectedDate(addMonths(selectedDate, 1))}>→</Button>
        </div>
      </div>

      {isLoading ? <p>Loading…</p> : (
        <>
          {report && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Income', value: report.total_income },
                { label: 'Expenses', value: report.total_expenses },
                { label: 'Invested', value: report.total_invested },
              ].map(({ label, value }) => (
                <Card key={label}>
                  <CardHeader className="pb-1">
                    <CardTitle className="text-xs text-muted-foreground">{label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl font-bold">{formatCurrency(value)}</p>
                  </CardContent>
                </Card>
              ))}
              <Card>
                <CardHeader className="pb-1">
                  <CardTitle className="text-xs text-muted-foreground">Savings Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold">{report.savings_rate.toFixed(1)}%</p>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>Category Breakdown</CardTitle></CardHeader>
              <CardContent>
                {breakdown.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No expense data for this month.</p>
                ) : (
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={breakdown}
                        dataKey="amount"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        label={(props: PieLabelRenderProps) =>
                          `${String(props.name ?? '')} ${Math.round((props.percent ?? 0) * 100)}%`
                        }
                      >
                        {breakdown.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>6-Month Trend</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={trend}>
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                    <Legend />
                    <Bar dataKey="needs" fill="#3b82f6" stackId="a" />
                    <Bar dataKey="wants" fill="#f59e0b" stackId="a" />
                    <Bar dataKey="fixed" fill="#6366f1" stackId="a" />
                    <Bar dataKey="investment" fill="#10b981" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {insights.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold">Insights</h3>
              {insights.map((insight, i) => (
                <div key={i} className="flex items-start gap-2 p-3 border rounded-md">
                  <Badge variant={SEVERITY_VARIANT[insight.severity]}>{insight.severity}</Badge>
                  <p className="text-sm">{insight.message}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <Button onClick={handleGenerate} disabled={isGenerating || !config}>
              {isGenerating ? 'Generating…' : 'Generate Report'}
            </Button>
            {report && (
              <PDFDownloadLink
                document={
                  <ReportPDFDocument report={report} breakdown={breakdown} insights={insights} />
                }
                fileName={`report-${year}-${String(month).padStart(2, '0')}.pdf`}
              >
                {({ loading }) => (
                  <Button variant="outline" disabled={loading}>
                    {loading ? 'Preparing…' : 'Download PDF'}
                  </Button>
                )}
              </PDFDownloadLink>
            )}
          </div>
        </>
      )}
    </div>
  )
}
