
import { useState } from 'react'
import type { MonitoringStation } from '../../../services/airQualityApi'

interface Props {
  stations: MonitoringStation[]
}

const GROUND = {
  latitude: 18.5280529,
  longitude: 73.853224,
}

function distanceFromGround(station: MonitoringStation) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const dLat = toRadians(station.latitude - GROUND.latitude)
  const dLon = toRadians(station.longitude - GROUND.longitude)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(GROUND.latitude)) *
      Math.cos(toRadians(station.latitude)) *
      Math.sin(dLon / 2) ** 2

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function PollutionDoseEstimator({ stations }: Props) {
  const [duration, setDuration] = useState(90)
  const [breathingRate, setBreathingRate] = useState(30)

  const nearestStation = [...stations].sort(
    (a, b) => distanceFromGround(a) - distanceFromGround(b),
  )[0]

  const estimatedDose =
    nearestStation && nearestStation.freshness !== 'stale'
      ? (nearestStation.value * breathingRate * duration) / 1_000_000
      : null

  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Personal Pollution Dose Estimator
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Estimate PM2.5 inhaled during an outdoor cricket practice session.
        </p>
      </div>

      {!nearestStation ? (
        <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          Station data is unavailable. The estimate cannot be calculated.
        </p>
      ) : nearestStation.freshness === 'stale' ? (
        <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          The nearest station reading is stale. A reliable dose estimate
          cannot be provided.
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Practice duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                max="600"
                value={duration}
                onChange={(event) =>
                  setDuration(Math.max(1, Math.min(600, Number(event.target.value))))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Breathing rate (litres/minute)
              </label>
              <input
                type="number"
                min="1"
                max="200"
                value={breathingRate}
                onChange={(event) =>
                  setBreathingRate(
                    Math.max(1, Math.min(200, Number(event.target.value))),
                  )
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
              />
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-slate-900 p-5 text-white">
            <p className="text-sm text-slate-300">
              Estimated inhaled PM2.5 mass
            </p>
            <p className="mt-2 text-3xl font-bold">
              {estimatedDose?.toFixed(4)} mg
            </p>
            <p className="mt-2 text-xs text-slate-300">
              Based on {nearestStation.value} {nearestStation.unit} from{' '}
              {nearestStation.station_name}.
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Formula: concentration × breathing rate × duration.
            This is an approximate inhaled mass, not the amount deposited
            in the lungs or a measure of health damage. The station reading
            may differ from actual conditions at the ground. Breathing rate
            is an adjustable assumption, not a personal measurement.
          </p>
        </>
      )}
    </section>
  )
}
