
import { useState } from 'react'
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock3,
  Info,
  Wind,
} from 'lucide-react'

type AlertType = 'all' | 'warning' | 'info' | 'success'

interface AlertItem {
  id: number
  title: string
  message: string
  time: string
  type: Exclude<AlertType, 'all'>
  location: string
  read: boolean
}

const initialAlerts: AlertItem[] = [
  {
    id: 1,
    title: 'Elevated PM2.5 concentration',
    message:
      'The illustrative PM2.5 reading has increased. Review current conditions before planning outdoor practice.',
    time: '10 minutes ago',
    type: 'warning',
    location: 'Ground North',
    read: false,
  },
  {
    id: 2,
    title: 'Monitoring station data delayed',
    message:
      'The last reported reading from this station is older than expected. Its current conditions are unknown.',
    time: '35 minutes ago',
    type: 'info',
    location: 'Ground South',
    read: false,
  },
  {
    id: 3,
    title: 'Alternative activity window identified',
    message:
      'An alternative time window is available for review based on the illustrative forecast.',
    time: '1 hour ago',
    type: 'success',
    location: 'Campus Cricket Ground',
    read: true,
  },
  {
    id: 4,
    title: 'Air quality conditions changed',
    message:
      'A change in reported air quality may affect the suitability of the previously selected activity window.',
    time: '2 hours ago',
    type: 'warning',
    location: 'Pune',
    read: true,
  },
]

const filters: { label: string; value: AlertType }[] = [
  { label: 'All alerts', value: 'all' },
  { label: 'Warnings', value: 'warning' },
  { label: 'Information', value: 'info' },
  { label: 'Recommendations', value: 'success' },
]

function getAlertStyle(type: AlertItem['type']) {
  switch (type) {
    case 'warning':
      return {
        icon: AlertTriangle,
        color: 'text-orange-600',
        background: 'bg-orange-50',
        label: 'Warning',
      }
    case 'info':
      return {
        icon: Info,
        color: 'text-blue-600',
        background: 'bg-blue-50',
        label: 'Information',
      }
    case 'success':
      return {
        icon: CheckCircle2,
        color: 'text-emerald-600',
        background: 'bg-emerald-50',
        label: 'Recommendation',
      }
  }
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [activeFilter, setActiveFilter] = useState<AlertType>('all')

  const filteredAlerts = alerts.filter(
    (alert) => activeFilter === 'all' || alert.type === activeFilter,
  )

  const unreadCount = alerts.filter((alert) => !alert.read).length

  function markAsRead(id: number) {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === id ? { ...alert, read: true } : alert,
      ),
    )
  }

  function markAllAsRead() {
    setAlerts((current) =>
      current.map((alert) => ({ ...alert, read: true })),
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-600">
            ENVIRONMENTAL INTELLIGENCE
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Alerts & Notifications
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Stay informed about changing air quality conditions.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3">
          <Bell size={18} className="text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-800">
            {unreadCount} unread
          </span>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Mark all as read
        </button>
      </section>

      <section className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <Bell className="mx-auto text-slate-400" size={30} />
            <p className="mt-3 font-medium text-slate-700">
              No alerts in this category
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const style = getAlertStyle(alert.type)
            const Icon = style.icon

            return (
              <article
                key={alert.id}
                className={`rounded-xl border bg-white p-5 shadow-sm ${
                  alert.read
                    ? 'border-slate-200'
                    : 'border-emerald-200'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div
                    className={`h-fit rounded-lg p-3 ${style.background}`}
                  >
                    <Icon size={22} className={style.color} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {alert.title}
                      </h3>

                      {!alert.read && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {alert.message}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Wind size={14} />
                        {alert.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        {alert.time}
                      </span>

                      <span className={`font-semibold ${style.color}`}>
                        {style.label}
                      </span>
                    </div>
                  </div>

                  {!alert.read && (
                    <button
                      type="button"
                      onClick={() => markAsRead(alert.id)}
                      className="self-start whitespace-nowrap rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </article>
            )
          })
        )}
      </section>

      <p className="text-xs leading-5 text-slate-400">
        Demonstration notifications only. These are not real-time health
        warnings or live environmental alerts.
      </p>
    </div>
  )
}
