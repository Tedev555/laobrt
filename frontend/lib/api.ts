import { Station, Schedule } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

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
