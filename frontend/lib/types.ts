export interface Station {
  id: number;
  name: string;
  name_lo: string;
  latitude: number;
  longitude: number;
  landmarks: string | null;
  route_order: number;
}

export interface Schedule {
  id: number;
  direction: "northbound" | "southbound";
  period: "peak" | "off_peak";
  start_time: string;
  end_time: string;
  frequency_min: number;
}
