
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export interface MonitoringStation {
  station_id: number;
  station_name: string;
  sensor_id: number;
  parameter: string;
  value: number;
  unit: string;
  latitude: number;
  longitude: number;
  measurement_time_utc: string;
  last_checked_utc: string;
  age_minutes: number;
  freshness: "fresh" | "aging" | "stale";
}

interface StationsApiResponse {
  city: string;
  total_stations: number;
  stations: MonitoringStation[];
}

export async function fetchMonitoringStations(): Promise<StationsApiResponse> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/stations`);

  if (!response.ok) {
    throw new Error(`Station API failed: HTTP ${response.status}`);
  }

  return response.json() as Promise<StationsApiResponse>;
}

export interface HistoricalReading {
  station_id: number;
  station_name: string;
  sensor_id: number;
  parameter: string;
  value: number;
  unit: string;
  latitude: number;
  longitude: number;
  measurement_time_utc: string;
  recorded_at_utc: string;
  age_minutes_at_ingestion: number;
  freshness_at_ingestion: "fresh" | "aging" | "stale";
}

interface HistoryApiResponse {
  city: string;
  total_history_records: number;
  history: HistoricalReading[];
}

export async function fetchHistoricalReadings(): Promise<HistoryApiResponse> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/history`);

  if (!response.ok) {
    throw new Error(`History API failed: HTTP ${response.status}`);
  }

  return response.json() as Promise<HistoryApiResponse>;
}