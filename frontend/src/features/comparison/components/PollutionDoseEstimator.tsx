import type { PracticeGround } from '../types/ground'
import { useState } from 'react'
import type { MonitoringStation } from '../../../services/airQualityApi'

interface Props {
  stations: MonitoringStation[]
  ground: PracticeGround
}

function distanceFromGround(station: MonitoringStation, ground: PracticeGround,) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const dLat = toRadians(station.latitude - ground.latitude)
  const dLon = toRadians(station.longitude - ground.longitude)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(ground.latitude)) *
      Math.cos(toRadians(station.latitude)) *
      Math.sin(dLon / 2) ** 2

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function formatAge(minutes: number) {
  if (!Number.isFinite(minutes) || minutes < 0) return 'Unknown'
  if (minutes < 1) return 'Less than a minute ago'

  if (minutes < 60) {
    const value = Math.floor(minutes)
    return `${value} ${value === 1 ? 'minute' : 'minutes'} ago`
  }

  const hours = Math.floor(minutes / 60)

  if (hours < 24) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  }

  const days = Math.floor(hours / 24)
  return `${days} ${days === 1 ? 'day' : 'days'} ago`
}

export default function PollutionDoseEstimator({ stations, ground }: Props) {
  const [duration, setDuration] = useState(90)
  const [breathingRate, setBreathingRate] = useState(30)
  const [selectedStationId, setSelectedStationId] = useState('auto')

  const usableStations = stations
    .filter((station) => {
      return (
        station.parameter.trim().toLowerCase() === 'pm25' &&
        station.unit.trim().toLowerCase() === 'ug/m3' &&
        Number.isFinite(station.value) &&
        station.value >= 0 &&
        Number.isFinite(station.latitude) &&
        Number.isFinite(station.longitude) &&
        station.latitude >= -90 &&
        station.latitude <= 90 &&
        station.longitude >= -180 &&
        station.longitude <= 180 &&
        Number.isFinite(station.age_minutes) &&
        station.age_minutes >= 0 &&
        (station.freshness === 'fresh' ||
          station.freshness === 'aging')
      )
    })
    .sort(
      (a, b) => distanceFromGround(a, ground) - distanceFromGround(b, ground),
    )

  const nearestStation = usableStations[0]

  const manuallySelectedStation = usableStations.find(
    (station) => String(station.station_id) === selectedStationId,
  )

  const selectedStation =
    selectedStationId === 'auto' || !manuallySelectedStation
      ? nearestStation
      : manuallySelectedStation

  const displayedSelection =
    manuallySelectedStation && selectedStationId !== 'auto'
      ? selectedStationId
      : 'auto'

  const estimatedDose = selectedStation
    ? (selectedStation.value * breathingRate * duration) / 1_000_000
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

      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Select monitoring station
        </label>

        <select
          value={displayedSelection}
          onChange={(event) => setSelectedStationId(event.target.value)}
          disabled={usableStations.length === 0}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-900"
        >
          <option value="auto">Auto (nearest usable station)</option>

          {usableStations.map((station) => (
            <option
              key={station.station_id}
              value={String(station.station_id)}
            >
              {station.station_name} — {station.value} {station.unit} —{' '}
              {station.freshness}
            </option>
          ))}
        </select>

        <p className="mt-2 text-xs text-slate-500">
          Stations are sorted by distance from COEP College Ground.
          Stale readings are excluded.
        </p>
      </div>

      {!selectedStation ? (
        <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          No usable fresh or aging PM2.5 station reading is available.
          The estimate cannot be calculated.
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
                  setDuration(
                    Math.max(1, Math.min(600, Number(event.target.value))),
                  )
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
              Based on {selectedStation.value} {selectedStation.unit} from{' '}
              {selectedStation.station_name}.
            </p>

            <p className="mt-1 text-xs text-slate-300">
              Measurement age: {formatAge(selectedStation.age_minutes)}
              {' · '}
              Status: {selectedStation.freshness}
            </p>

            <p className="mt-1 text-xs text-slate-300">
              Distance from COEP College Ground:{' '}
              {distanceFromGround(selectedStation, ground).toFixed(2)} km
            </p>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Formula: PM2.5 concentration × breathing rate × duration.
            Concentration is assumed constant throughout the session, as is
            the selected breathing rate. This estimates inhaled PM2.5 mass,
            not the amount deposited in the lungs or a measure of health
            damage. The nearby station reading may differ from actual
            conditions at the ground. Breathing rate is an adjustable
            assumption, not a personal measurement.
          </p>
        </>
      )}
    </section>
  )
}
