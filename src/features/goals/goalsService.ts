import { supabase } from '@/lib/supabaseClient'
import type { Goal, CreateGoal, GoalContribution } from './types'

export const getGoals = async (userId: string): Promise<Goal[]> => {
  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', userId)
    .eq('is_completed', false)
    .order('target_date', { ascending: true })
  if (error) throw error
  return data as Goal[]
}

export const createGoal = async (userId: string, payload: CreateGoal): Promise<Goal> => {
  const { data, error } = await supabase
    .from('goals')
    .insert({ user_id: userId, ...payload })
    .select()
    .single()
  if (error) throw error
  return data as Goal
}

export const updateGoal = async (id: string, payload: Partial<CreateGoal>): Promise<Goal> => {
  const { data, error } = await supabase
    .from('goals')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Goal
}

export const deleteGoal = async (id: string): Promise<void> => {
  const { error } = await supabase.from('goals').delete().eq('id', id)
  if (error) throw error
}

export const addContribution = async (
  goalId: string,
  userId: string,
  amount: number,
  date: string,
  notes?: string,
): Promise<GoalContribution> => {
  const { data, error } = await supabase
    .from('goal_contributions')
    .insert({ goal_id: goalId, user_id: userId, amount, date, notes })
    .select()
    .single()
  if (error) throw error
  return data as GoalContribution
}
