import { useEffect, useState } from 'react'
import { format, subMonths, addMonths } from 'date-fns'
import { Pencil, Trash2 } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useExpenseStore, selectFilteredExpenses, selectCategoryTotals } from '@/store/expenseStore'
import { useSalaryStore } from '@/store/salaryStore'
import { computeAllocation } from '@/types/salary.types'
import { ExpenseForm } from './ExpenseForm'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { CATEGORY_LABELS, WARNING_THRESHOLDS } from '@/lib/constants'
import type { Expense } from '@/types/expense.types'
import type { ExpenseCategory } from '@/lib/constants'

export const ExpensesPage = () => {
  const { user } = useAuthStore()
  const store = useExpenseStore()
  const { config } = useSalaryStore()
  const filtered = selectFilteredExpenses(store)
  const totals = selectCategoryTotals(store.expenses)
  const totalSpend = filtered.reduce((s, e) => s + e.amount, 0)

  const [showForm, setShowForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>()

  const alloc = config ? computeAllocation(config.monthly_salary, config.savings_divisor) : null
  const needsWarning = alloc && totals.needs > alloc.spendingBudget * WARNING_THRESHOLDS.NEEDS
  const wantsWarning = alloc && totals.wants > alloc.spendingBudget * WARNING_THRESHOLDS.WANTS

  useEffect(() => {
    if (user) store.fetchExpenses(user.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, store.filterMonth])

  const handleAdd = async (payload: Parameters<typeof store.addExpense>[1]) => {
    if (user) await store.addExpense(user.id, payload)
  }

  const handleEdit = async (payload: Parameters<typeof store.addExpense>[1]) => {
    if (editingExpense) await store.editExpense(editingExpense.id, payload)
  }

  const prevMonth = () =>
    store.setFilterMonth(format(subMonths(new Date(store.filterMonth + '-01'), 1), 'yyyy-MM'))
  const nextMonth = () =>
    store.setFilterMonth(format(addMonths(new Date(store.filterMonth + '-01'), 1), 'yyyy-MM'))

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Expenses</h2>
        <Button onClick={() => { setEditingExpense(undefined); setShowForm(true) }}>Add Expense</Button>
      </div>

      {(needsWarning || wantsWarning) && (
        <Alert variant="destructive">
          <AlertDescription>
            {needsWarning && <p>Needs spending exceeds 50% of your budget.</p>}
            {wantsWarning && <p>Wants spending exceeds 30% of your budget.</p>}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-center gap-4 flex-wrap">
        <Button variant="outline" size="sm" onClick={prevMonth}>←</Button>
        <span className="font-medium">
          {format(new Date(store.filterMonth + '-01'), 'MMMM yyyy')}
        </span>
        <Button variant="outline" size="sm" onClick={nextMonth}>→</Button>
        <Select
          value={store.filterCategory}
          onValueChange={(v) => store.setFilterCategory(v as ExpenseCategory | 'all')}
        >
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {(['needs', 'wants', 'fixed', 'investment'] as const).map((c) => (
              <SelectItem key={c} value={c}>{CATEGORY_LABELS[c]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-4 flex-wrap items-center">
        {(['needs', 'wants', 'fixed', 'investment'] as const).map((c) => (
          <div key={c} className="text-sm">
            <span className="text-muted-foreground">{CATEGORY_LABELS[c]}: </span>
            <strong>{formatCurrency(totals[c])}</strong>
          </div>
        ))}
        <div className="text-sm font-semibold ml-auto">Total: {formatCurrency(totalSpend)}</div>
      </div>

      {store.isLoading ? <p>Loading…</p> : (
        <div className="border rounded-md overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-left">Notes</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-t hover:bg-muted/50">
                  <td className="p-3">{formatDate(e.expense_date)}</td>
                  <td className="p-3"><Badge variant="outline">{CATEGORY_LABELS[e.category]}</Badge></td>
                  <td className="p-3 text-right">{formatCurrency(e.amount)}</td>
                  <td className="p-3 text-muted-foreground">{e.notes ?? '—'}</td>
                  <td className="p-3 text-right space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { setEditingExpense(e); setShowForm(true) }}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => store.removeExpense(e.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-muted-foreground">
                    No expenses this month.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <ExpenseForm
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={editingExpense ? handleEdit : handleAdd}
        expense={editingExpense}
        isLoading={store.isMutating}
      />
    </div>
  )
}
