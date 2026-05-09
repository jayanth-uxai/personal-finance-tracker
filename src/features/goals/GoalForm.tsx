import { useState, useEffect, type FormEvent } from 'react'
import { format } from 'date-fns'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Goal, CreateGoal } from './types'

type Props = {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateGoal) => Promise<void>
  goal?: Goal
  isLoading?: boolean
}

export const GoalForm = ({ open, onClose, onSubmit, goal, isLoading }: Props) => {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))

  useEffect(() => {
    if (goal) {
      setName(goal.name)
      setAmount(String(goal.target_amount))
      setDate(goal.target_date)
    } else {
      setName('')
      setAmount('')
      setDate(format(new Date(), 'yyyy-MM-dd'))
    }
  }, [goal, open])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await onSubmit({ name, target_amount: Number(amount), target_date: date })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{goal ? 'Edit Goal' : 'New Goal'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="goal-name">Goal Name</Label>
            <Input
              id="goal-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Goa Trip"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal-amount">Target Amount (₹)</Label>
            <Input
              id="goal-amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min={1}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal-date">Target Date</Label>
            <Input
              id="goal-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving…' : 'Save Goal'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
