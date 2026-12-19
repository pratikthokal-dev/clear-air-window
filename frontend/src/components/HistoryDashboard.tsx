
import { useCallback, useEffect, useState } from 'react'
import {
  fetchHistoricalReadings,
  type HistoricalReading,
} from '../services/airQualityApi'

export default function HistoryDashboard() {
  const [readings, setReadings] = useState<HistoricalReading[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const result = await fetchHistoricalReadings()

      const sorted = [...result.history].sort(
        (a, b) =>
          new Date(b.measurement_time_utc).getTime() -
          new Date(a.measurement_time_utc).getTime(),
      )

      setReadings(sorted)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load historical readings.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadHistory()
  }, [loadHistory])

  function formatDate(value: string) {
    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return 'Unknown'

    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    })
  }

  function formatAge(minutes: number) {
    if (!Number.isFinite(minutes) || minutes < 0) return 'Unknown'
    if (minutes < 60) return `${Math.round(minutes)} min`
    if (minutes < 1440) return `${Math.floor(minutes / 60)} hr`
    return `${Math.floor(minutes / 1440)} days`
  }

  function freshnessStyle(freshness: HistoricalReading['freshness_at_ingestion']) {
    switch (freshness) {
      case 'fresh':
        return 'bg-emerald-500/15 text-emerald-400'
      case 'aging':
        return 'bg-amber-500/15 text-amber-400'
      default:
        return 'bg-red-500/15 text-red-400'
    }
  }

  return (
    <section className="space-y-5 rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Historical Air Quality</h2>
          <p className="mt-1 text-sm text-slate-400">
            Previously collected PM2.5 measurements from Pune monitoring stations.
          </p>
        </div>

        <button
          onClick={() => void loadHistory()}
          disabled={loading}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {loading && (
        <p className="py-8 text-center text-sm text-slate-400">
          Loading historical readings...
        </p>
      )}

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
          <p className="text-sm text-red-300">{error}</p>
          <button
            onClick={() => void loadHistory()}
            className="mt-3 text-sm font-medium text-red-200 underline"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-sm text-slate-400">Total records</p>
              <p className="mt-1 text-2xl font-semibold">{readings.length}</p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-sm text-slate-400">Monitoring stations</p>
              <p className="mt-1 text-2xl font-semibold">
                {new Set(readings.map((reading) => reading.station_id)).size}
              </p>
            </div>
          </div>

          {readings.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              No historical readings are available.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-white/5 text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Station</th>
                    <th className="px-4 py-3 font-medium">PM2.5</th>
                    <th className="px-4 py-3 font-medium">Measured at</th>
                    <th className="px-4 py-3 font-medium">Age at collection</th>
                    <th className="px-4 py-3 font-medium">Freshness then</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {readings.map((reading) => (
                    <tr
                      key={`${reading.station_id}-${reading.measurement_time_utc}`}
                      className="transition hover:bg-white/5"
                    >
                      <td className="px-4 py-3 font-medium text-slate-200">
                        {reading.station_name}
                      </td>
                      <td className="px-4 py-3 font-semibold text-white">
                        {reading.value.toFixed(2)}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          {reading.unit}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {formatDate(reading.measurement_time_utc)}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {formatAge(reading.age_minutes_at_ingestion)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${freshnessStyle(reading.freshness_at_ingestion)}`}
                        >
                          {reading.freshness_at_ingestion}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="text-xs leading-relaxed text-slate-500">
            Historical freshness describes the reading when it was collected,
            not its current freshness. These records are not sufficient for
            reliable air-quality forecasting.
          </p>
        </>
      )}
    </section>
  )
}
