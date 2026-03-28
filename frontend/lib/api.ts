import { Station, Schedule, SystemInfo, FeederRoute, Driver, DriverRoute, DriverSchedule } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.json();
}

async function patchJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function getStations(): Promise<Station[]> {
  const res = await fetch(`${API_BASE}/api/stations`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch stations");
  return res.json();
}

export async function getStation(id: number): Promise<Station> {
  const res = await fetch(`${API_BASE}/api/stations/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch station");
  return res.json();
}

export async function getSchedules(): Promise<Schedule[]> {
  const res = await fetch(`${API_BASE}/api/schedules`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch schedules");
  return res.json();
}

export async function getSystemInfo(): Promise<SystemInfo> {
  const res = await fetch(`${API_BASE}/api/system-info`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch system info");
  return res.json();
}

export async function getFeederRoutes(): Promise<FeederRoute[]> {
  const res = await fetch(`${API_BASE}/api/feeder-routes`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch feeder routes");
  return res.json();
}

export async function registerDriver(data: {
  name: string;
  phone: string;
  id_doc_type: string;
  id_doc_number: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_color: string;
  vehicle_plate: string;
  available_seats: number;
}): Promise<Driver> {
  return postJSON("/api/drivers", data);
}

export async function createDriverRoute(
  driverId: number,
  data: { origin: string; destination: string; station_ids: number[] }
): Promise<DriverRoute> {
  return postJSON(`/api/drivers/${driverId}/routes`, data);
}

export async function createDriverSchedule(
  driverId: number,
  data: {
    schedule_type: string;
    direction: string;
    day_of_week?: number | null;
    specific_date?: string | null;
    start_time: string;
    end_time: string;
  }
): Promise<DriverSchedule> {
  return postJSON(`/api/drivers/${driverId}/schedules`, data);
}

export async function toggleDriverAvailability(driverId: number, isAvailable: boolean): Promise<void> {
  return patchJSON(`/api/drivers/${driverId}/availability`, { is_available: isAvailable });
}
