import { useState, useEffect, type FormEvent } from 'react'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { EXPENSE_CATEGORIES, CATEGORY_LABELS } from '@/lib/constants'
import type { Expense, CreateExpense } from '@/types/expense.types'
import type { ExpenseCategory } from '@/lib/constants'

type Props = {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateExpense) => Promise<void>
  expense?: Expense
  isLoading?: boolean
}

export const ExpenseForm = ({ open, onClose, onSubmit, expense, isLoading }: Props) => {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<ExpenseCategory>('needs')
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (expense) {
      setAmount(String(expense.amount))
      setCategory(expense.category)
      setDate(expense.expense_date)
      setNotes(expense.notes ?? '')
    } else {
      setAmount('')
      setCategory('needs')
      setDate(format(new Date(), 'yyyy-MM-dd'))
      setNotes('')
    }
  }, [expense, open])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await onSubmit({ amount: Number(amount), category, expense_date: date, notes: notes || undefined })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{expense ? 'Edit Expense' : 'Add Expense'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (₹)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min={0.01}
              step={0.01}
            />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as ExpenseCategory)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {EXPENSE_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{CATEGORY_LABELS[c]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Input
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>{isLoading ? 'Saving…' : 'Save'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
