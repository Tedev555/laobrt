export interface Station {
  id: number;
  name: string;
  name_lo: string;
  latitude: number;
  longitude: number;
  landmarks: string | null;
  route_order: number;
  is_terminus: boolean;
}

export interface Schedule {
  id: number;
  direction: "northbound" | "southbound";
  period: "peak" | "off_peak";
  start_time: string;
  end_time: string;
  frequency_min: number;
}

export interface SystemInfo {
  operating_hours: { start: string; end: string; daily: boolean };
  fleet: { total_buses: number; seats_per_bus: number; type: string };
  bus_specs: {
    length_m: number;
    doors: number;
    features: string[];
    guidance: string;
    manufacturer: string;
  };
  free_trial: {
    start_date: string;
    end_date: string;
    fare_start_date: string;
  };
  lane_rules: {
    exclusive_start: string;
    exclusive_end: string;
    open_start: string;
    open_end: string;
    exceptions: string[];
  };
  project_background: {
    name: string;
    funders: string[];
    total_investment_usd: number;
    future_upgrade: string;
  };
  phase2: {
    target: string;
    extensions: { destination: string; road: string }[];
  };
  major_roads: { roads: string[] };
  route_info: {
    length_km: number;
    total_stations: number;
    northern_terminus: string;
    southern_terminus: string;
  };
}

export interface FeederRoute {
  id: number;
  name: string;
  frequency_min: number;
  connects_to_station_id: number | null;
  launched_date: string | null;
  route_order: number;
}

export type IDDocumentType = "passport" | "national_id" | "family_book";
export type ScheduleType = "recurring" | "one_off";
export type TripDirection = "outbound" | "return";

export interface Driver {
  id: number;
  name: string;
  phone: string;
  id_doc_type: IDDocumentType;
  id_doc_number: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_color: string;
  vehicle_plate: string;
  available_seats: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface DriverRoute {
  id: number;
  driver_id: number;
  origin: string;
  destination: string;
  stations: { station_id: number; station_order: number; station_name: string }[];
}

export interface DriverSchedule {
  id: number;
  driver_id: number;
  schedule_type: ScheduleType;
  direction: TripDirection;
  day_of_week: number | null;
  specific_date: string | null;
  start_time: string;
  end_time: string;
}
