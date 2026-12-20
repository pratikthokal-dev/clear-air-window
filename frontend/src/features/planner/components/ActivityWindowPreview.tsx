
import { CalendarClock, Clock, Info } from 'lucide-react'

export default function ActivityWindowPreview() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-2.5">
          <CalendarClock className="text-blue-600" size={21} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Outdoor Activity Planner
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Cricket practice planning
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-amber-700" />
          <span className="text-sm font-semibold text-amber-900">
            Hourly forecast unavailable
          </span>
        </div>

        <p className="mt-2 text-sm text-amber-800">
          The system currently monitors available station readings.
          It does not yet have an hourly air-quality forecast to
          identify the best future practice window.
        </p>
      </div>

      <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
        <div className="flex items-start gap-2">
          <Info size={17} className="mt-0.5 shrink-0 text-slate-500" />
          <div>
            <p className="text-sm font-medium text-slate-800">
              What you can do now
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Review the monitoring station readings, their PM2.5
              measurements, and data freshness before planning
              outdoor practice.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        No future practice time is classified as safe or recommended
        without suitable forecast data.
      </p>
    </section>
  )
}
