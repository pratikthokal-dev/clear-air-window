
import AQIOverview from '../features/air-quality/components/AQIOverview'
import AQITrendChart from '../features/air-quality/components/AQITrendChart'

export default function AirQualityPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="mb-2 text-sm font-semibold text-emerald-600">
          ENVIRONMENTAL MONITORING
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Air Quality Monitoring
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Monitor pollution indicators and understand how air quality changes
          over time.
        </p>
      </section>

      <AQIOverview />
      <AQITrendChart />

      <p className="text-xs text-slate-500">
        Demonstration data only. Live monitoring will be connected during
        backend integration.
      </p>
    </div>
  )
}
