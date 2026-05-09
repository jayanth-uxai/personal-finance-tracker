import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Receipt, BarChart2, Target, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from '@/features/auth/authService'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/expenses', icon: Receipt, label: 'Expenses' },
  { to: '/reports', icon: BarChart2, label: 'Reports' },
  { to: '/goals', icon: Target, label: 'Goals' },
  { to: '/settings/salary', icon: Settings, label: 'Settings' },
]

export const Sidebar = () => (
  <aside className="w-60 min-h-screen border-r bg-card flex flex-col">
    <div className="p-6 border-b">
      <h1 className="text-lg font-semibold">Finance Tracker</h1>
    </div>
    <nav className="flex-1 p-4 space-y-1">
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )
          }
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
    </nav>
    <div className="p-4 border-t">
      <button
        onClick={() => signOut()}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        Sign out
      </button>
    </div>
  </aside>
)
