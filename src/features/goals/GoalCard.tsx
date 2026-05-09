import { format } from 'date-fns'
import { Pencil, Trash2, PlusCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { monthlyRequired, weeklyRequired, progressPercent } from './goalCalculations'
import type { Goal } from './types'

type Props = {
  goal: Goal
  onEdit: (goal: Goal) => void
  onDelete: (id: string) => void
  onContribute: (goal: Goal) => void
}

export const GoalCard = ({ goal, onEdit, onDelete, onContribute }: Props) => {
  const monthly = monthlyRequired(goal.target_amount, goal.current_saved, goal.target_date)
  const weekly = weeklyRequired(monthly)
  const pct = progressPercent(goal.current_saved, goal.target_amount)

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{goal.name}</CardTitle>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={() => onContribute(goal)}>
              <PlusCircle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onEdit(goal)}>
              <Pencil className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onDelete(goal.id)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Saved</span>
          <span>{formatCurrency(goal.current_saved)} / {formatCurrency(goal.target_amount)}</span>
        </div>
        <div
          className="w-full bg-muted rounded-full h-2"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {pct}% complete · Target: {format(new Date(goal.target_date), 'dd MMM yyyy')}
        </p>
        <div className="grid grid-cols-2 gap-2 text-sm pt-1">
          <div className="rounded-md bg-muted p-2 text-center">
            <p className="text-xs text-muted-foreground">Monthly needed</p>
            <p className="font-semibold">{formatCurrency(monthly)}</p>
          </div>
          <div className="rounded-md bg-muted p-2 text-center">
            <p className="text-xs text-muted-foreground">Weekly needed</p>
            <p className="font-semibold">{formatCurrency(weekly)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
