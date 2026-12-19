
import { NavLink } from 'react-router-dom'
import {
  Activity,
  Bell,
  CalendarDays,
  CloudSun,
  Gauge,
  GitCompareArrows,
  LayoutDashboard,
  MapPin,
  Trophy,
  Wind,
  History,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Air Quality', path: '/air-quality', icon: Wind },
  { label: 'Forecasting', path: '/forecast', icon: CloudSun },
  { label: 'Ground Comparison', path: '/comparison', icon: GitCompareArrows },
  { label: 'Historical Data', path: '/history', icon: History },
  { label: 'Activity Planner', path: '/planner', icon: CalendarDays },
  { label: 'Pollution Dose', path: '/dose', icon: Activity },
  { label: 'City Rankings', path: '/rankings', icon: Trophy },
  { label: 'Alerts', path: '/alerts', icon: Bell },
]

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav className={mobile ? 'flex gap-2' : 'space-y-1'}>
      {navItems.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                    isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                } ${mobile ? 'whitespace-nowrap' : ''}`
                }
          >
            <Icon size={18} />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default function Sidebar() {
  return (
    <>
      <div className="border-b border-slate-200 bg-white px-3 py-2 md:hidden">
        <div className="overflow-x-auto">
          <NavigationLinks mobile />
        </div>
      </div>

      <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 px-4 py-6 md:flex">
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="rounded-xl bg-emerald-500 p-2">
            <Gauge size={23} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white">
              Clear Air Window
            </h1>
            <p className="text-xs text-slate-300">Environmental Intelligence</p>
          </div>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
          Workspace
        </p>

        <NavigationLinks />

        <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="mb-2 flex items-center gap-2 text-emerald-400">
            <MapPin size={16} />
            <span className="text-xs font-semibold">Our mission</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Helping people find safer windows for outdoor activities.
          </p>
        </div>
      </aside>
    </>
  )
}
