import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useSalaryStore } from '@/store/salaryStore'
import { useGoalsStore, selectTotalMonthlyGoalBurden } from '@/store/goalsStore'
import { computeAllocation } from '@/types/salary.types'
import { formatCurrency } from '@/lib/utils'
import { AllocationCard } from './AllocationCard'

export const DashboardPage = () => {
  const { user } = useAuthStore()
  const { config, fetchConfig, isLoading } = useSalaryStore()
  const { items: goals, loadGoals } = useGoalsStore()
  const goalBurden = selectTotalMonthlyGoalBurden(goals)

  useEffect(() => {
    if (user) {
      fetchConfig(user.id)
      loadGoals(user.id)
    }
  }, [user, fetchConfig, loadGoals])

  if (isLoading) return <p>Loading…</p>

  if (!config) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-muted-foreground">No salary configured yet.</p>
        <Link
          to="/settings/salary"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Set up salary
        </Link>
      </div>
    )
  }

  const alloc = computeAllocation(config.monthly_salary, config.savings_divisor)
  const salary = config.monthly_salary

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-muted-foreground">Monthly salary: {formatCurrency(salary)}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <AllocationCard
          title="Needs"
          amount={alloc.needsAmount}
          percentage={Math.round((alloc.needsAmount / salary) * 100)}
          colorClass="text-blue-600"
        />
        <AllocationCard
          title="Wants"
          amount={alloc.wantsAmount}
          percentage={Math.round((alloc.wantsAmount / salary) * 100)}
          colorClass="text-amber-600"
        />
        <AllocationCard
          title="Investments"
          amount={alloc.investmentTarget}
          percentage={Math.round((alloc.investmentTarget / salary) * 100)}
          colorClass="text-green-600"
        />
      </div>
      {goalBurden > 0 && (
        <p className="text-sm text-muted-foreground">
          + {formatCurrency(goalBurden)}/month committed to goals
        </p>
      )}
    </div>
  )
}
