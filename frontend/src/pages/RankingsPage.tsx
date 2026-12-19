
import { useState } from 'react'
import { Globe2, MapPin, Trophy } from 'lucide-react'

type RankingType = 'cities' | 'states' | 'countries'

interface Ranking {
  name: string
  region: string
  aqi: number
}

const rankingData: Record<RankingType, Ranking[]> = {
  cities: [
    { name: 'Bengaluru', region: 'Karnataka, India', aqi: 42 },
    { name: 'Pune', region: 'Maharashtra, India', aqi: 65 },
    { name: 'Mumbai', region: 'Maharashtra, India', aqi: 78 },
    { name: 'Hyderabad', region: 'Telangana, India', aqi: 91 },
    { name: 'Delhi', region: 'Delhi, India', aqi: 156 },
  ],
  states: [
    { name: 'Kerala', region: 'India', aqi: 38 },
    { name: 'Karnataka', region: 'India', aqi: 52 },
    { name: 'Maharashtra', region: 'India', aqi: 68 },
    { name: 'Telangana', region: 'India', aqi: 83 },
    { name: 'Haryana', region: 'India', aqi: 145 },
  ],
  countries: [
    { name: 'Finland', region: 'Europe', aqi: 18 },
    { name: 'Australia', region: 'Oceania', aqi: 24 },
    { name: 'Canada', region: 'North America', aqi: 31 },
    { name: 'India', region: 'Asia', aqi: 89 },
    { name: 'Pakistan', region: 'Asia', aqi: 132 },
  ],
}

const tabs: { id: RankingType; label: string; icon: typeof MapPin }[] = [
  { id: 'cities', label: 'Cities', icon: MapPin },
  { id: 'states', label: 'States', icon: Trophy },
  { id: 'countries', label: 'Countries', icon: Globe2 },
]

function getAQILabel(aqi: number) {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for sensitive groups'
  return 'Unhealthy'
}

function getAQIColor(aqi: number) {
  if (aqi <= 50) return 'bg-emerald-100 text-emerald-700'
  if (aqi <= 100) return 'bg-yellow-100 text-yellow-800'
  if (aqi <= 150) return 'bg-orange-100 text-orange-700'
  return 'bg-red-100 text-red-700'
}

export default function RankingsPage() {
  const [activeTab, setActiveTab] = useState<RankingType>('cities')

  const rankings = [...rankingData[activeTab]].sort(
    (a, b) => a.aqi - b.aqi,
  )

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <p className="text-sm font-semibold text-emerald-600">
          ENVIRONMENTAL INTELLIGENCE
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Air Quality Rankings
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Compare illustrative air-quality values across cities, states and countries.
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-5">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="mt-5">
          <h3 className="font-semibold text-slate-900">
            {activeTab === 'cities'
              ? 'Indian City Rankings'
              : activeTab === 'states'
                ? 'Indian State Rankings'
                : 'Global Country Rankings'}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Ordered from lower to higher illustrative AQI.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-3 py-3">Rank</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">AQI</th>
                <th className="px-3 py-3">Category</th>
              </tr>
            </thead>

            <tbody>
              {rankings.map((item, index) => (
                <tr
                  key={item.name}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-3 py-4 text-sm font-semibold text-slate-600">
                    #{index + 1}
                  </td>

                  <td className="px-3 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.region}
                    </p>
                  </td>

                  <td className="px-3 py-4 text-sm font-bold text-slate-900">
                    {item.aqi}
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getAQIColor(item.aqi)}`}
                    >
                      {getAQILabel(item.aqi)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-400">
          Demonstration dataset only. These values are not current measurements
          or verified rankings. AQI categories shown here use an illustrative
          classification and must be aligned to the selected official AQI
          standard before production use.
        </p>
      </section>
    </div>
  )
}
