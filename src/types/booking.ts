export interface Booking {
  id: string
  lead_id: string
  quote_id?: string
  created_at: string
  booking_date: string
  time_slot: "morning" | "afternoon" | "evening"
  status: "pending" | "confirmed" | "cancelled"
}
