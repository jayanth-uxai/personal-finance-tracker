export type Goal = {
  id: string
  user_id: string
  name: string
  target_amount: number
  target_date: string
  current_saved: number
  is_completed: boolean
  created_at: string
  updated_at: string
}

export type CreateGoal = {
  name: string
  target_amount: number
  target_date: string
}

export type GoalContribution = {
  id: string
  goal_id: string
  user_id: string
  amount: number
  date: string
  notes: string | null
}
