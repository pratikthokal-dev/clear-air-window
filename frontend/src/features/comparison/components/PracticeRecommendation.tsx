
import type { MonitoringStation } from '../../../services/airQualityApi'

interface Props {
  stations: MonitoringStation[]
}

const GROUND = {
  latitude: 18.5280529,
  longitude: 73.853224,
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

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function PracticeRecommendation({ stations }: Props) {
  const nearestStation = [...stations].sort(
    (a, b) =>
      calculateDistance(
        GROUND.latitude,
        GROUND.longitude,
        a.latitude,
        a.longitude,
      ) -
      calculateDistance(
        GROUND.latitude,
        GROUND.longitude,
        b.latitude,
        b.longitude,
      ),
  )[0]

  const freshStations = stations.filter(
    (station) => station.freshness === 'fresh',
  )

  let title = 'Insufficient fresh data'
  let message =
    'We cannot confidently recommend an outdoor practice window because no monitoring station currently has a fresh reading.'
  let statusColor = 'border-amber-300 bg-amber-50 text-amber-900'

  if (nearestStation?.freshness === 'fresh') {
    title = 'Fresh nearby reading available'
    message =
      'A nearby station has a recent reading. Review the PM2.5 concentration and local conditions before deciding on outdoor practice.'
    statusColor = 'border-emerald-300 bg-emerald-50 text-emerald-900'
  } else if (freshStations.length > 0) {
    title = 'Check nearby station freshness'
    message =
      'Fresh readings are available elsewhere, but the nearest station is not fresh. Use caution when interpreting conditions at the practice ground.'
  }

  if (stations.length === 0) {
    title = 'Station data unavailable'
    message =
      'No monitoring station data is available. An outdoor practice recommendation cannot be generated.'
    statusColor = 'border-red-300 bg-red-50 text-red-900'
  }

  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3">
        <p className="text-sm font-medium text-slate-500">
          Practice Suitability Assessment
        </p>
        <h3 className="mt-1 text-lg font-bold text-slate-900">
          COEP College Ground
        </h3>
      </div>

      <div className={`rounded-lg border p-4 ${statusColor}`}>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-2 text-sm">{message}</p>
      </div>

      {nearestStation && (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Nearest station</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {nearestStation.station_name}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">PM2.5 reading</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {nearestStation.value} {nearestStation.unit}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Reading age</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {nearestStation.age_minutes} minutes
            </p>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-500">
        This is a preliminary data-quality assessment, not a health or safety
        certification. Station readings are not direct ground measurements.
        Future practice-window recommendations require reliable hourly
        forecasts.
      </p>
    </section>
  )
}
