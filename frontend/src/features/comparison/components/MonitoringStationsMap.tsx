
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import type { MonitoringStation } from '../../../services/airQualityApi'

import type { PracticeGround } from '../types/ground'

interface Props {
  stations: MonitoringStation[]
  ground: PracticeGround
}

const DEMO_GROUND = {
  name: 'COEP College Ground',
  latitude: 18.5280529,
  longitude: 73.853224,
}

function createStationIcon(freshness: MonitoringStation['freshness']) {
  const colors = {
    fresh: '#16a34a',
    aging: '#d97706',
    stale: '#dc2626',
  }

  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: 18px;
        height: 18px;
        background: ${colors[freshness]};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 1px 5px rgba(0,0,0,0.4);
      "></div>
    `,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  })
}

const groundIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      font-size: 28px;
      width: 32px;
      height: 36px;
      text-align: center;
    ">🏏</div>
  `,
  iconSize: [32, 36],
  iconAnchor: [16, 30],
})

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const earthRadiusKm = 6371

  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function MonitoringStationsMap({ stations, ground }: Props) {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900">
          Air Quality Monitoring Map
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Monitoring stations around  {ground.name}
        </p>
      </div>

      <MapContainer
        center={[ground.latitude, ground.longitude]}
        zoom={12}
        scrollWheelZoom
        className="h-[420px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={[ground.latitude, ground.longitude]}
          icon={groundIcon}
        >
          <Popup>
            <strong>{DEMO_GROUND.name}</strong>
            <br />
            Sample practice ground
          </Popup>
        </Marker>

        {stations.map((station) => {
          const distance = calculateDistance(
            ground.latitude,
            ground.longitude,
            station.latitude,
            station.longitude,
          )

          return (
            <Marker
              key={station.station_id}
              position={[station.latitude, station.longitude]}
              icon={createStationIcon(station.freshness)}
            >
              <Popup>
                <div className="space-y-1">
                  <strong>{station.station_name}</strong>
                  <p>PM2.5: {station.value} {station.unit}</p>
                  <p>Freshness: {station.freshness}</p>
                  <p>Distance from ground: {distance.toFixed(2)} km</p>
                  <p>Reading age: {station.age_minutes} minutes</p>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      <div className="flex flex-wrap gap-5 p-4 text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-600" />
          Fresh
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-amber-600" />
          Aging
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-600" />
          Stale
        </span>
        <span>🏏 Demo ground</span>
      </div>
    </section>
  )
}
