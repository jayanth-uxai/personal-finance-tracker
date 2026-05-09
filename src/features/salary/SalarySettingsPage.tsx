import { useEffect, useState, type FormEvent } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useSalaryStore } from '@/store/salaryStore'
import { computeAllocation } from '@/types/salary.types'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const SalarySettingsPage = () => {
  const { user } = useAuthStore()
  const { config, fetchConfig, saveConfig, isLoading } = useSalaryStore()
  const [salary, setSalary] = useState('')
  const [divisor, setDivisor] = useState('')

  useEffect(() => {
    if (user) fetchConfig(user.id)
  }, [user, fetchConfig])

  useEffect(() => {
    if (config) {
      setSalary(String(config.monthly_salary))
      setDivisor(String(config.savings_divisor))
    }
  }, [config])

  const salaryNum = Number(salary)
  const divisorNum = Number(divisor)
  const preview = salaryNum > 0 && divisorNum > 0 ? computeAllocation(salaryNum, divisorNum) : null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!user || !salaryNum || !divisorNum) return
    await saveConfig(user.id, { monthly_salary: salaryNum, savings_divisor: divisorNum })
  }

  return (
    <div className="max-w-xl space-y-6">
      <h2 className="text-2xl font-semibold">Salary Settings</h2>
      <Card>
        <CardHeader>
          <CardTitle>Monthly Income</CardTitle>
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
            <div className="space-y-2">
              <Label htmlFor="divisor">Savings Divisor</Label>
              <Input
                id="divisor"
                type="number"
                value={divisor}
                onChange={(e) => setDivisor(e.target.value)}
                placeholder="50"
                required
                min={1}
              />
              <p className="text-xs text-muted-foreground">
                Investment target = Salary ÷ Divisor (e.g. divisor 50 = invest 2% monthly)
              </p>
            </div>
            {preview && (
              <div className="rounded-md border p-4 space-y-1 text-sm bg-muted/50">
                <p className="font-medium mb-2">Allocation Preview</p>
                <p>Investment Target: <strong>{formatCurrency(preview.investmentTarget)}</strong></p>
                <p>Spending Budget: <strong>{formatCurrency(preview.spendingBudget)}</strong></p>
                <p className="text-muted-foreground pl-4">↳ Needs (50%): {formatCurrency(preview.needsAmount)}</p>
                <p className="text-muted-foreground pl-4">↳ Wants (30%): {formatCurrency(preview.wantsAmount)}</p>
                <p className="text-muted-foreground pl-4">↳ Remaining (20%): {formatCurrency(preview.investmentsFromBudget)}</p>
              </div>
            )}
            {isLoading && <p className="text-sm text-muted-foreground">Saving…</p>}
            <Button type="submit" disabled={isLoading}>
              Save Settings
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
