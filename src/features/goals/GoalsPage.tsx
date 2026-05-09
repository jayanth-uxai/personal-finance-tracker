import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useGoalsStore, selectTotalMonthlyGoalBurden } from '@/store/goalsStore'
import { GoalCard } from './GoalCard'
import { GoalForm } from './GoalForm'
import { ContributionModal } from './ContributionModal'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import type { Goal, CreateGoal } from './types'

export const GoalsPage = () => {
  const { user } = useAuthStore()
  const store = useGoalsStore()
  const totalMonthly = selectTotalMonthlyGoalBurden(store.items)

  const [showForm, setShowForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>()
  const [contributingGoal, setContributingGoal] = useState<Goal | undefined>()

  useEffect(() => {
    if (user) store.loadGoals(user.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const handleFormSubmit = async (payload: CreateGoal) => {
    if (!user) return
    if (editingGoal) {
      await store.editGoal(editingGoal.id, payload)
    } else {
      await store.addGoal(user.id, payload)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Goals</h2>
          {store.items.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Total monthly required: {formatCurrency(totalMonthly)}
            </p>
          )}
        </div>
        <Button onClick={() => { setEditingGoal(undefined); setShowForm(true) }}>Add Goal</Button>
      </div>

      {store.isLoading ? (
        <p>Loading…</p>
      ) : store.items.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          No goals yet. Add one to start planning!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {store.items.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onEdit={(g) => { setEditingGoal(g); setShowForm(true) }}
              onDelete={(id) => store.removeGoal(id)}
              onContribute={(g) => setContributingGoal(g)}
            />
          ))}
        </div>
      )}

      <GoalForm
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleFormSubmit}
        goal={editingGoal}
        isLoading={store.isSubmitting}
      />

      {contributingGoal && (
        <ContributionModal
          open={true}
          goalName={contributingGoal.name}
          onClose={() => setContributingGoal(undefined)}
          onSubmit={(amount, date, notes) =>
            user
              ? store.logContribution(contributingGoal.id, user.id, amount, date, notes)
              : Promise.resolve()
          }
          isLoading={store.isSubmitting}
        />
      )}
    </div>
  )
}
