
import { CalendarClock, Clock, Sun } from 'lucide-react'

const windows = [
  {
    time: '06:00 AM – 07:00 AM',
    activity: 'Morning practice',
    condition: 'Illustrative lower pollution',
    status: 'Potential window',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    time: '12:00 PM – 01:00 PM',
    activity: 'Afternoon practice',
    condition: 'Illustrative moderate pollution',
    status: 'Review conditions',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    time: '06:00 PM – 07:00 PM',
    activity: 'Evening practice',
    condition: 'Illustrative higher pollution',
    status: 'Avoid in this example',
    color: 'bg-red-100 text-red-700',
  },
]

export default function ActivityWindowPreview() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-emerald-50 p-2.5">
          <CalendarClock className="text-emerald-600" size={21} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Outdoor Activity Windows
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Example cricket practice schedule
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {windows.map((window) => (
          <article
            key={window.time}
            className="rounded-lg border border-slate-100 bg-slate-50 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-slate-500" />
                <span className="text-sm font-semibold text-slate-800">
                  {window.time}
                </span>
              </div>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${window.color}`}
              >
                {window.status}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <Sun size={16} className="text-amber-500" />
              <span className="text-sm text-slate-600">
                {window.activity}
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-500">
              {window.condition}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Illustrative schedule only, not a live forecast or health recommendation.
      </p>
    </section>
  )
}
