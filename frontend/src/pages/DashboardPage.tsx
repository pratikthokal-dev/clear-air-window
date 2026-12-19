import PollutionDoseCalculator from '../features/pollution-dose/components/PollutionDoseCalculator'
import { MapPin } from 'lucide-react'
import AQIOverview from '../features/air-quality/components/AQIOverview'
import AQITrendChart from '../features/air-quality/components/AQITrendChart'
import MonitoringStations from '../features/comparison/components/MonitoringStations'
import ActivityWindowPreview from '../features/planner/components/ActivityWindowPreview'

export default function DashboardPage() {
  return (
  <div className="mx-auto max-w-7xl space-y-8">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p className="mb-2 text-sm font-semibold text-emerald-600">
          ENVIRONMENTAL INTELLIGENCE
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Air Quality Dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Understand pollution conditions and make smarter outdoor decisions.
        </p>
      </div>

      <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-3">
        <MapPin size={17} className="text-emerald-600" />
        <span className="text-sm font-medium text-slate-700">
          Pune, Maharashtra
        </span>
      </div>
    </section>

    <AQIOverview />

    <AQITrendChart />

    <MonitoringStations />

    <ActivityWindowPreview />

    <PollutionDoseCalculator />
  </div>
)
}
