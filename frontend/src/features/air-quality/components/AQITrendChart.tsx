
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const trendData = [
  { time: '06 AM', pm25: 42 },
  { time: '08 AM', pm25: 55 },
  { time: '10 AM', pm25: 48 },
  { time: '12 PM', pm25: 67 },
  { time: '02 PM', pm25: 59 },
  { time: '04 PM', pm25: 74 },
  { time: '06 PM', pm25: 65 },
  { time: '08 PM', pm25: 81 },
]

export default function AQITrendChart() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-6">
        <h3 className="font-semibold text-slate-900">
          PM2.5 Concentration Trend
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Illustrative hourly measurements · µg/m³
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={trendData}
            margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              formatter={(value) => [`${value} µg/m³`, 'PM2.5']}
              contentStyle={{
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
              }}
            />

            <Line
              type="monotone"
              dataKey="pm25"
              stroke="#059669"
              strokeWidth={3}
              dot={{ r: 4, fill: '#059669' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Demonstration chart only. No live sensor data is connected yet.
      </p>
    </section>
  )
}
