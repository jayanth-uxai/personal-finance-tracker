import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useAuthStore } from '@/store/authStore'
import { useSalaryStore } from '@/store/salaryStore'
import { computeAllocation, FIRE_ALLOCATION } from '@/types/salary.types'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export const SalarySettingsPage = () => {
  const { user } = useAuthStore()
  const { config, fetchConfig, saveConfig, isLoading } = useSalaryStore()
  const [salary, setSalary] = useState('')

  useEffect(() => {
    if (user) fetchConfig(user.id)
  }, [user, fetchConfig])

  useEffect(() => {
    if (config) setSalary(String(config.monthly_salary))
  }, [config])

  const salaryNum = Number(salary)
  const preview = salaryNum > 0 ? computeAllocation(salaryNum) : null

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault()
    if (!user || !salaryNum) return
    try {
      await saveConfig(user.id, { monthly_salary: salaryNum })
      toast.success('Settings saved')
    } catch {
      toast.error('Failed to save settings')
    }
  }

  return (
    <div className="max-w-xl space-y-6">
      <h2 className="text-2xl font-semibold">Salary Settings</h2>
      <Card>
        <CardHeader>
          <CardTitle>Monthly Income</CardTitle>
          <CardDescription>
            Your budget follows the FIRE 50/20/30 rule — built for aggressive wealth building.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="salary">Monthly Salary (₹)</Label>
              <Input
                id="salary"
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="100000"
                required
                min={1}
              />
            </div>

            <div className="rounded-md border divide-y text-sm">
              {[
                { label: 'Needs', pct: FIRE_ALLOCATION.needs, amount: preview?.needs, color: 'text-blue-600' },
                { label: 'Wants', pct: FIRE_ALLOCATION.wants, amount: preview?.wants, color: 'text-amber-600' },
                { label: 'Investments', pct: FIRE_ALLOCATION.investments, amount: preview?.investments, color: 'text-emerald-600' },
              ].map(({ label, pct, amount, color }) => (
                <div key={label} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${color}`}>{Math.round(pct * 100)}%</span>
                    <span className="text-muted-foreground">{label}</span>
                  </div>
                  <span className="font-medium tabular-nums">
                    {amount == null ? '—' : formatCurrency(amount)}
                  </span>
                </div>
              ))}
            </div>

            <Button type="submit" disabled={isLoading || !salaryNum}>
              Save Settings
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
