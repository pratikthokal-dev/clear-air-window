import RankingsPage from './pages/RankingsPage'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import PlaceholderPage from './pages/PlaceholderPage'
import AlertsPage from './pages/AlertsPage'
import AirQualityPage from './pages/AirQualityPage'
import MonitoringStations from './features/comparison/components/MonitoringStations'
import HistoryDashboard from './components/HistoryDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />

          <Route path="/air-quality" element={<AirQualityPage />} />

          <Route
            path="/forecast"
            element={
              <PlaceholderPage
                title="Air Quality Forecasting"
                description="Understand upcoming air quality conditions and potential activity windows."
              />
            }
          />

          <Route
            path="/comparison"
            element={
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Ground Comparison
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Compare Pune monitoring stations and their latest PM2.5 readings.
                  </p>
                </div>

                <MonitoringStations />
              </div>
            }
/>
          <Route
            path="/history"
            element={
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Historical Air Quality
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore previously collected PM2.5 measurements across Pune monitoring stations.
                  </p>
                </div>

                <HistoryDashboard />
              </div>
            }
/>
          <Route
            path="/planner"
            element={
              <PlaceholderPage
                title="Outdoor Activity Planner"
                description="Explore suitable time windows for outdoor activities."
              />
            }
          />

          <Route
            path="/dose"
            element={
              <PlaceholderPage
                title="Personal Pollution Dose"
                description="Estimate inhaled PM2.5 mass using concentration, breathing rate and exposure duration."
              />
            }
          />

          <Route
            path="/rankings"
            element={
              <RankingsPage
                />}/>



          <Route path="/alerts" element={<AlertsPage />} />
              </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
