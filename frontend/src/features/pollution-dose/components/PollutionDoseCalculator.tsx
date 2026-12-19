
import { useState } from 'react'
import { Activity, Calculator, Clock3, Wind } from 'lucide-react'

export default function PollutionDoseCalculator() {
  const [concentration, setConcentration] = useState(65)
  const [breathingRate, setBreathingRate] = useState(0.5)
  const [duration, setDuration] = useState(1)

  const inhaledMass = concentration * breathingRate * duration
  const inhaledMassMg = inhaledMass / 1000

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-emerald-50 p-2.5">
          <Calculator size={21} className="text-emerald-600" />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Personal Pollution Dose Estimator
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Estimate inhaled PM2.5 mass during outdoor activity
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Wind size={16} />
            PM2.5 concentration (µg/m³)
          </span>

          <input
            type="number"
            min="0"
            step="0.1"
            value={concentration}
            onChange={(event) =>
              setConcentration(Math.max(0, Number(event.target.value)))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Activity size={16} />
            Breathing rate (m³/hour)
          </span>

          <input
            type="number"
            min="0"
            step="0.01"
            value={breathingRate}
            onChange={(event) =>
              setBreathingRate(Math.max(0, Number(event.target.value)))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Clock3 size={16} />
            Exposure duration (hours)
          </span>

          <input
            type="number"
            min="0"
            step="0.25"
            value={duration}
            onChange={(event) =>
              setDuration(Math.max(0, Number(event.target.value)))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </label>
      </div>

      <div className="mt-6 rounded-xl bg-emerald-50 p-5">
        <p className="text-sm font-medium text-emerald-800">
          Estimated inhaled PM2.5 mass
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-bold text-emerald-700">
            {inhaledMass.toFixed(2)}
          </span>
          <span className="text-sm text-emerald-700">µg</span>
        </div>

        <p className="mt-1 text-sm text-emerald-700">
          {inhaledMassMg.toFixed(4)} mg
        </p>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        This is a simplified estimate of inhaled particle mass based on
        user-entered assumptions. It does not measure deposited dose,
        individual exposure precisely, or health damage.
      </p>
    </section>
  )
}
