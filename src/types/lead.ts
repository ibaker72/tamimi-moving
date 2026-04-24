export interface Lead {
  id: string
  created_at: string
  source: "quote_form" | "contact_form" | "popup" | "book_now"
  name: string
  phone?: string
  email?: string
  notes?: string
  openclaw_sent: boolean
  openclaw_id?: string
  metadata?: Record<string, unknown>
}
