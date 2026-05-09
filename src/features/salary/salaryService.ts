import { supabase } from '@/lib/supabaseClient'
import type { UpsertSalaryConfig, SalaryConfig } from '@/types/salary.types'

export const fetchLatestSalaryConfig = async (userId: string): Promise<SalaryConfig | null> => {
  const { data, error } = await supabase
    .from('salary_configs')
    .select('*')
    .eq('user_id', userId)
    .order('effective_from', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data
}

export const upsertSalaryConfig = async (userId: string, payload: UpsertSalaryConfig): Promise<SalaryConfig> => {
  const row = { user_id: userId, ...payload }
  const { data, error } = await supabase
    .from('salary_configs')
    .insert(row as never)
    .select()
    .single()
  if (error) throw error
  return data
}
