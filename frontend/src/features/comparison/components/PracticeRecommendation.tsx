
import type { PracticeGround } from '../types/ground'
import type { MonitoringStation } from '../../../services/airQualityApi'

interface Props {
  stations: MonitoringStation[]
  ground: PracticeGround
}

function isValidCoordinate(latitude: number, longitude: number) {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  )
}

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180

  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2

  const safeA = Math.min(1, Math.max(0, a))

  return 6371 * 2 * Math.atan2(Math.sqrt(safeA), Math.sqrt(1 - safeA))
}

function isPM25(parameter: string) {
  const normalized = parameter
    .toLowerCase()
    .replace(/[\s_-]/g, '')

  return ['pm25', 'pm2.5', 'pm₂.₅'].includes(normalized)
}

export default function PracticeRecommendation({ stations, ground }: Props) {
  const validFreshStations = stations
    .filter(
      (station) =>
        station.freshness === 'fresh' &&
        isPM25(station.parameter) &&
        Number.isFinite(station.value) &&
        station.value >= 0 &&
        Number.isFinite(station.age_minutes) &&
        station.age_minutes >= 0 &&
        isValidCoordinate(station.latitude, station.longitude),
    )
    .map((station) => ({
      ...station,
      distance: calculateDistance(
        ground.latitude,
        ground.longitude,
        station.latitude,
        station.longitude,
      ),
    }))

  const nearestFreshStation = [...validFreshStations].sort(
    (a, b) => a.distance - b.distance,
  )[0]

  // Compare PM2.5 readings only when their units match.
  const comparableStations = nearestFreshStation
    ? validFreshStations.filter(
        (station) =>
          station.unit.trim().toLowerCase() ===
          nearestFreshStation.unit.trim().toLowerCase(),
      )
    : []

  const lowestPM25Station = [...comparableStations].sort(
    (a, b) => a.value - b.value,
  )[0]

  let title = 'Insufficient fresh data'
  let message =
    'No valid fresh PM2.5 reading is currently available for this assessment.'
  let statusColor = 'border-amber-300 bg-amber-50 text-amber-900'

  if (stations.length === 0) {
    title = 'Station data unavailable'
    message =
      'No monitoring station data is available. The practice ground cannot currently be assessed.'
    statusColor = 'border-red-300 bg-red-50 text-red-900'
  } else if (validFreshStations.length === 0) {
    title = 'No usable fresh PM2.5 readings'
    message =
      'Available station readings are stale, invalid, or do not contain valid PM2.5 measurements. Check the monitoring data before planning practice.'
  } else if (comparableStations.length === 1) {
    title = 'One comparable fresh reading available'
    message =
      'Only one valid fresh PM2.5 reading is available in the nearest station’s measurement unit. There is not enough comparable data to assess differences between stations.'
    statusColor = 'border-blue-300 bg-blue-50 text-blue-900'
  } else {
    title = 'Fresh PM2.5 readings compared'
    message =
      'Multiple stations have valid fresh PM2.5 readings in the same unit. The station with the lowest reported concentration is identified below for comparison.'
    statusColor = 'border-emerald-300 bg-emerald-50 text-emerald-900'
  }

  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3">
        <p className="text-sm font-medium text-slate-500">
          Practice Suitability Assessment
        </p>
        <h3 className="mt-1 text-lg font-bold text-slate-900">
          {ground.name}
        </h3>
      </div>

      <div className={`rounded-lg border p-4 ${statusColor}`}>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-2 text-sm">{message}</p>
      </div>

      {nearestFreshStation && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              Nearest fresh PM2.5 station
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {nearestFreshStation.station_name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {nearestFreshStation.distance.toFixed(2)} km from {ground.name}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              Lowest reported PM2.5
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {lowestPM25Station?.station_name ?? 'Not available'}
            </p>
            {lowestPM25Station && (
              <p className="mt-1 text-xs text-slate-500">
                {lowestPM25Station.value} {lowestPM25Station.unit}
                {' · '}
                {lowestPM25Station.distance.toFixed(2)} km away
              </p>
            )}
          </div>
        </div>
      )}

      {comparableStations.length > 1 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold text-slate-800">
            Comparable fresh station readings
          </h4>

          <div className="space-y-2">
            {[...comparableStations]
              .sort((a, b) => a.value - b.value)
              .map((station) => (
                <div
                  key={`${station.station_id}-${station.sensor_id}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {station.station_name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {station.distance.toFixed(2)} km away
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">
                      {station.value} {station.unit}
                    </p>
                    <p className="text-xs text-slate-500">
                      {station.age_minutes} minutes old
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-500">
        Lower reported PM2.5 does not establish that a location is safe
        for exercise. These are nearby station measurements, not direct
        ground measurements. Distance and local conditions affect how
        representative each reading may be. This is not an hourly forecast
        or a health and safety certification.
      </p>
    </section>
  )
}
