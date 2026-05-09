export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string; created_at: string; updated_at: string }
        Insert: { id: string; email: string; created_at?: string; updated_at?: string }
        Update: { email?: string; updated_at?: string }
        Relationships: []
      }
      salary_configs: {
        Row: {
          id: string; user_id: string; monthly_salary: number
          savings_divisor: number; effective_from: string
          created_at: string; updated_at: string
        }
        Insert: {
          id?: string; user_id: string; monthly_salary: number; savings_divisor: number
          effective_from?: string; created_at?: string; updated_at?: string
        }
        Update: { monthly_salary?: number; savings_divisor?: number; updated_at?: string }
        Relationships: []
      }
      expenses: {
        Row: {
          id: string; user_id: string; amount: number; category: string
          expense_date: string; notes: string | null; created_at: string; updated_at: string
        }
        Insert: {
          id?: string; user_id: string; amount: number; category: string
          expense_date: string; notes?: string; created_at?: string; updated_at?: string
        }
        Update: { amount?: number; category?: string; expense_date?: string; notes?: string; updated_at?: string }
        Relationships: []
      }
      monthly_reports: {
        Row: {
          id: string; user_id: string; month: number; year: number
          total_income: number; total_expenses: number; total_invested: number
          savings_rate: number; generated_at: string
        }
        Insert: {
          id?: string; user_id: string; month: number; year: number
          total_income: number; total_expenses: number; total_invested: number
          savings_rate: number; generated_at?: string
        }
        Update: {
          total_income?: number; total_expenses?: number; total_invested?: number
          savings_rate?: number; generated_at?: string
        }
        Relationships: []
      }
      report_insights: {
        Row: {
          id: string; report_id: string; user_id: string
          type: string; category: string | null; message: string
          severity: string; created_at: string
        }
        Insert: {
          id?: string; report_id: string; user_id: string; type: string
          category?: string; message: string; severity: string; created_at?: string
        }
        Update: { message?: string; severity?: string }
        Relationships: []
      }
      goals: {
        Row: {
          id: string; user_id: string; name: string
          target_amount: number; target_date: string
          current_saved: number; is_completed: boolean
          created_at: string; updated_at: string
        }
        Insert: {
          id?: string; user_id: string; name: string
          target_amount: number; target_date: string
          current_saved?: number; is_completed?: boolean
          created_at?: string; updated_at?: string
        }
        Update: {
          name?: string; target_amount?: number; target_date?: string
          is_completed?: boolean; updated_at?: string
        }
        Relationships: []
      }
      goal_contributions: {
        Row: {
          id: string; goal_id: string; user_id: string
          amount: number; date: string; notes: string | null; created_at: string
        }
        Insert: {
          id?: string; goal_id: string; user_id: string
          amount: number; date: string; notes?: string; created_at?: string
        }
        Update: { amount?: number; notes?: string }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
