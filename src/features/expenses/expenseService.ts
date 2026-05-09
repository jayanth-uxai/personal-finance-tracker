import { supabase } from '@/lib/supabaseClient'
import { startOfMonth, endOfMonth, format } from 'date-fns'
import type { CreateExpense, UpdateExpense, Expense } from '@/types/expense.types'

export const fetchExpenses = async (userId: string, month: string): Promise<Expense[]> => {
  const date = new Date(month + '-01')
  const from = format(startOfMonth(date), 'yyyy-MM-dd')
  const to = format(endOfMonth(date), 'yyyy-MM-dd')
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .eq('user_id', userId)
    .gte('expense_date', from)
    .lte('expense_date', to)
    .order('expense_date', { ascending: false })
  if (error) throw error
  return data as Expense[]
}

export const createExpense = async (userId: string, payload: CreateExpense): Promise<Expense> => {
  const { data, error } = await supabase
    .from('expenses')
    .insert({ user_id: userId, ...payload })
    .select()
    .single()
  if (error) throw error
  return data as Expense
}

export const updateExpense = async (id: string, payload: UpdateExpense): Promise<Expense> => {
  const { data, error } = await supabase
    .from('expenses')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Expense
}

export const deleteExpense = async (id: string): Promise<void> => {
  const { error } = await supabase.from('expenses').delete().eq('id', id)
  if (error) throw error
}
