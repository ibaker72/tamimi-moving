export interface Quote {
  id: string
  lead_id: string
  created_at: string
  move_type: "local" | "long_distance" | "commercial"
  move_date?: string
  origin_zip?: string
  destination_zip?: string
  num_rooms?: number
  extras?: string[]
  status: "new" | "contacted" | "booked" | "closed"
}
