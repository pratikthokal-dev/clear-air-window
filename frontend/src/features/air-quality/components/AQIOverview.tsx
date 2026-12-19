
import { Activity, Droplets, Wind, Gauge } from 'lucide-react'

const metrics = [
  {
    title: 'Air Quality Index',
    value: '156',
    unit: 'AQI',
    description: 'Illustrative reading',
    icon: Gauge,
    color: 'text-orange-600',
    background: 'bg-orange-50',
  },
  {
    title: 'PM2.5',
    value: '65.4',
    unit: 'µg/m³',
    description: 'Illustrative concentration',
    icon: Activity,
    color: 'text-red-600',
    background: 'bg-red-50',
  },
  {
    title: 'PM10',
    value: '112',
    unit: 'µg/m³',
    description: 'Illustrative concentration',
    icon: Wind,
    color: 'text-blue-600',
    background: 'bg-blue-50',
  },
  {
    title: 'Humidity',
    value: '58',
    unit: '%',
    description: 'Illustrative reading',
    icon: Droplets,
    color: 'text-cyan-600',
    background: 'bg-cyan-50',
  },
]

export default function AQIOverview() {
  return (
    <section>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Air Quality Overview
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Key environmental indicators · Sample data, not live measurements
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <article
              key={metric.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {metric.title}
                </p>

                <div className={`rounded-lg p-2 ${metric.background}`}>
                  <Icon size={19} className={metric.color} />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-slate-900">
                  {metric.value}
                </span>
                <span className="text-sm text-slate-500">{metric.unit}</span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {metric.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
