import { useEffect, useState } from 'react'
import { Clock3, MapPin, RadioTower, RefreshCw } from 'lucide-react'
import {
  fetchMonitoringStations,
  type MonitoringStation,
} from '../../../services/airQualityApi'
import MonitoringStationsMap from './MonitoringStationsMap'
import PracticeRecommendation from './PracticeRecommendation'
import PollutionDoseEstimator from './PollutionDoseEstimator'
import PracticeAlerts from './PracticeAlerts'
import { DEFAULT_GROUND } from '../types/ground'



function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const earthRadiusKm = 6371

  const toRadians = (degrees: number) => (degrees * Math.PI) / 180

  const latitudeDifference = toRadians(lat2 - lat1)
  const longitudeDifference = toRadians(lon2 - lon1)

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(longitudeDifference / 2) ** 2

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return earthRadiusKm * c
}

function formatAge(minutes: number) {
  if (!Number.isFinite(minutes) || minutes < 0) {
    return 'Unknown'
  }

  if (minutes < 1) {
    return 'Less than a minute ago'
  }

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

function getStatus(freshness: MonitoringStation['freshness']) {
  switch (freshness) {
    case 'fresh':
      return {
        label: 'Fresh',
        color: 'bg-emerald-100 text-emerald-700',
      }
    case 'aging':
      return {
        label: 'Aging',
        color: 'bg-amber-100 text-amber-700',
      }
    default:
      return {
        label: 'Stale',
        color: 'bg-red-100 text-red-700',
      }
  }
}

export default function MonitoringStations() {
  const [stations, setStations] = useState<MonitoringStation[]>([])
  const [loading, setLoading] = useState(true)

  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [currentTime, setCurrentTime] = useState(Date.now())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now())
    }, 60 * 1000)

    return () => clearInterval(timer)
  }, [])
  async function loadStations() {
    try {
      setLoading(true)
      setError(null)

      const data = await fetchMonitoringStations()
      setStations(data.stations)
      setLastUpdated(new Date())
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load monitoring stations.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  void loadStations()

  const refreshInterval = setInterval(() => {
    void loadStations()
  }, 15 * 60 * 1000)

  return () => {
    clearInterval(refreshInterval)
  }
}, [])

  if (loading) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-500">
          Loading monitoring station data...
        </p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="rounded-xl border border-red-200 bg-white p-6">
        <p className="font-semibold text-red-700">
          Unable to load station data
        </p>
        <p className="mt-2 text-sm text-slate-500">{error}</p>

        <button
          onClick={() => void loadStations()}
          className="mt-4 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
        >
          <RefreshCw size={15} />
          Retry
        </button>
      </section>
    )
  }


  // Calculate live measurement age and freshness
  const updatedStations: MonitoringStation[] = stations.map((station) => {
    const measurementTime = new Date(
      station.measurement_time_utc,
    ).getTime()

    if (!Number.isFinite(measurementTime)) {
      return {
        ...station,
        age_minutes: Number.NaN,
        freshness: 'stale' as const,
      }
    }

    const elapsedMinutes = (currentTime - measurementTime) / 60000

    if (elapsedMinutes < 0) {
      return {
        ...station,
        age_minutes: Number.NaN,
        freshness: 'stale' as const,
      }
    }

    const ageMinutes = Math.floor(elapsedMinutes)

    const freshness =
      ageMinutes <= 60
        ? 'fresh'
        : ageMinutes <= 180
          ? 'aging'
          : 'stale'

    return {
      ...station,
      age_minutes: ageMinutes,
      freshness,
    }
  })

  // Calculate freshness counts
  const freshCount = updatedStations.filter(
    (station) => station.freshness === 'fresh',
  ).length

  const agingCount = updatedStations.filter(
    (station) => station.freshness === 'aging',
  ).length

  const staleCount = updatedStations.filter(
    (station) => station.freshness === 'stale',
  ).length

  // Sort stations by freshness
  const sortedStations = [...updatedStations].sort((a, b) => {
    const priority = {
      fresh: 0,
      aging: 1,
      stale: 2,
    }

    return priority[a.freshness] - priority[b.freshness]
  })
  return (
    <section>
      <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-900">
              AWS Data Pipeline Status
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {stations.length} monitoring stations received
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Last successful fetch:{' '}
              {lastUpdated ? lastUpdated.toLocaleString() : 'Not available'}
            </p>
          </div>

          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            API Connected
          </span>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <MapPin className="text-emerald-600" size={20} />
          <h3 className="font-semibold text-slate-900">
            Demo Practice Ground
          </h3>
        </div>


        <h4 className="mt-2 text-lg font-bold text-slate-900">
          {DEFAULT_GROUND.name}
        </h4>

        <p className="mt-1 text-sm text-slate-500">
          Shivajinagar, Pune · {DEFAULT_GROUND.latitude}, {DEFAULT_GROUND.longitude}
        </p>

        <p className="mt-2 text-xs text-slate-400">
          Sample ground selected for the hackathon demonstration.
        </p>
      </div>
        <MonitoringStationsMap
            stations={updatedStations}
            ground={DEFAULT_GROUND}
          />

        <PracticeRecommendation
          stations={updatedStations}
           ground={DEFAULT_GROUND}
        />

        <PollutionDoseEstimator
          stations={updatedStations}
          ground={DEFAULT_GROUND}
        />

        <PracticeAlerts
          stations={updatedStations}
          ground={DEFAULT_GROUND}
        />
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Nearby Monitoring Stations
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Pune station readings and distance from the demo ground.
        </p>
      </div>

      {updatedStations.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
          No monitoring station records are currently available.
        </p>
      ) : (
        <div>
          <div className="mb-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm text-emerald-700">Fresh</p>
              <p className="mt-1 text-2xl font-bold text-emerald-800">
                {freshCount}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-amber-700">Aging</p>
              <p className="mt-1 text-2xl font-bold text-amber-800">
                {agingCount}
              </p>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-700">Stale</p>
              <p className="mt-1 text-2xl font-bold text-red-800">
                {staleCount}
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {sortedStations.map((station) => {
              const status = getStatus(station.freshness)

              const distance = calculateDistance(
                DEFAULT_GROUND.latitude,
                DEFAULT_GROUND.longitude,
                station.latitude,
                station.longitude,
              )

              return (
                <article
                  key={station.station_id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <RadioTower
                        size={19}
                        className="shrink-0 text-emerald-600"
                      />
                      <h4 className="font-semibold text-slate-800">
                        {station.station_name}
                      </h4>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    Pune monitoring station
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-500">
                        <MapPin size={15} />
                        Distance from ground
                      </span>
                      <span className="font-semibold text-slate-800">
                        {distance.toFixed(2)} km
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">PM2.5</span>
                      <span className="font-semibold text-slate-800">
                        {station.value} {station.unit}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Coordinates</span>
                      <span className="text-right font-medium text-slate-800">
                        {station.latitude.toFixed(3)},{' '}
                        {station.longitude.toFixed(3)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-500">
                        <Clock3 size={15} />
                        Last measured
                      </span>
                      <span className="text-right font-semibold text-slate-800">
                        {formatAge(station.age_minutes)}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Distances are straight-line estimates. Station readings are not
          direct ground measurements. Check freshness before making decisions.
        </p>

        <button
          onClick={() => void loadStations()}
          className="flex shrink-0 items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          <RefreshCw size={13} />
          Refresh
        </button>
      </div>
    </section>
  )
}
