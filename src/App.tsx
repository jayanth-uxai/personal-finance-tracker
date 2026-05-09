import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSupabaseSession } from '@/hooks/useSupabaseSession'
import { AuthGuard } from '@/components/shared/AuthGuard'
import { AppShell } from '@/components/shared/AppShell'
import { LoginPage } from '@/features/auth/LoginPage'
import { RegisterPage } from '@/features/auth/RegisterPage'

// Placeholder pages — real implementations come in later tasks
const DashboardPage = () => <div className="text-2xl font-semibold">Dashboard (coming soon)</div>
const SalarySettingsPage = () => <div className="text-2xl font-semibold">Salary Settings (coming soon)</div>
const ExpensesPage = () => <div className="text-2xl font-semibold">Expenses (coming soon)</div>
const ReportsPage = () => <div className="text-2xl font-semibold">Reports (coming soon)</div>
const GoalsPage = () => <div className="text-2xl font-semibold">Goals (coming soon)</div>

export const App = () => {
  useSupabaseSession()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <AuthGuard>
              <AppShell />
            </AuthGuard>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="settings/salary" element={<SalarySettingsPage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="goals" element={<GoalsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
