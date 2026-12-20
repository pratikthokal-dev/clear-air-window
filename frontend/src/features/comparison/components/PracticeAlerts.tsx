import type { PracticeGround } from '../types/ground'
import type { MonitoringStation } from '../../../services/airQualityApi'

interface Props {
  stations: MonitoringStation[]
   ground: PracticeGround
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

export default function PracticeAlerts({ stations, ground  }: Props) {
  const nearestStation = [...stations].sort(
    (a, b) =>
      calculateDistance(
        ground.latitude,
        ground.longitude,
        a.latitude,
        a.longitude,
      ) -
      calculateDistance(
        ground.latitude,
        ground.longitude,
        b.latitude,
        b.longitude,
      ),
  )[0]

  const alerts: {
    title: string
    message: string
    type: 'warning' | 'danger' | 'info'
  }[] = []

  if (!nearestStation) {
    alerts.push({
      title: 'Station data unavailable',
      message:
        'No monitoring station data is available. Check the AWS data pipeline before planning outdoor practice.',
      type: 'danger',
    })
  } else {
    if (nearestStation.freshness === 'stale') {
      alerts.push({
        title: 'Outdated air-quality reading',
        message:
          `${nearestStation.station_name} has a reading ${nearestStation.age_minutes} minutes old. Do not rely on it for a current practice decision.`,
        type: 'danger',
      })
    } else if (nearestStation.freshness === 'aging') {
      alerts.push({
        title: 'Air-quality reading needs verification',
        message:
          `${nearestStation.station_name} has a reading ${nearestStation.age_minutes} minutes old. Check for a newer reading before practice.`,
        type: 'warning',
      })
    } else {
      alerts.push({
        title: 'Recent station reading available',
        message:
          `${nearestStation.station_name} reports PM2.5 of ${nearestStation.value} ${nearestStation.unit}. This is a nearby station measurement, not a direct ground measurement.`,
        type: 'info',
      })
    }

    const staleCount = stations.filter(
      (station) => station.freshness === 'stale',
    ).length

    if (staleCount > 0) {
      alerts.push({
        title: 'Some monitoring stations are outdated',
        message:
          `${staleCount} of ${stations.length} station readings are stale. Compare freshness before interpreting the map.`,
        type: 'warning',
      })
    }
  }

  const styles = {
    danger: 'border-red-200 bg-red-50 text-red-900',
    warning: 'border-amber-200 bg-amber-50 text-amber-900',
    info: 'border-blue-200 bg-blue-50 text-blue-900',
  }

  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Practice Alerts
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Data freshness and monitoring updates for the demo ground.
        </p>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={`${alert.title}-${index}`}
            className={`rounded-lg border p-4 ${styles[alert.type]}`}
          >
            <p className="font-semibold">{alert.title}</p>
            <p className="mt-1 text-sm">{alert.message}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        These are monitoring-data alerts, not medical warnings or automatic
        safe/unsafe practice decisions. No hourly forecast or automatic
        rescheduling is currently available.
      </p>
    </section>
  )
}
