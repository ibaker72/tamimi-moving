import { NextRequest, NextResponse } from "next/server"
import { bookingSchema } from "@/lib/validations/booking.schema"
import { sendToOpenClaw } from "@/lib/openclaw"
import { sendConfirmationEmail } from "@/lib/email"
import { sendSmsConfirmation } from "@/lib/sms"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = bookingSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data
    let bookingId: string | null = null

    // Save to Supabase (when configured)
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js")
        const supabase = createClient(supabaseUrl, supabaseKey)

        const { data: lead } = await supabase
          .from("leads")
          .insert({ source: "book_now", name: data.name, phone: data.phone, email: data.email, notes: data.notes })
          .select("id")
          .single()

        if (lead) {
          const { data: booking } = await supabase
            .from("bookings")
            .insert({ lead_id: lead.id, booking_date: data.booking_date, time_slot: data.time_slot })
            .select("id")
            .single()
          if (booking) bookingId = booking.id
        }
      }
    } catch (dbErr) {
      console.error("[API/booking] DB error (non-blocking):", dbErr)
    }

    sendToOpenClaw({
      name: data.name,
      phone: data.phone,
      email: data.email,
      move_date: data.booking_date,
      notes: data.notes,
      source: "book_now",
      tags: ["book_now", "booked", data.time_slot],
    }).catch(() => {})

    sendConfirmationEmail(data.email, data.name, "booking").catch(() => {})

    if (data.phone) {
      const msg = `Hi ${data.name}, your Tamimi Moving booking request for ${data.booking_date} (${data.time_slot}) has been received! We'll confirm shortly. Questions? Call (555) 867-5309`
      sendSmsConfirmation(data.phone, msg).catch(() => {})
    }

    return NextResponse.json({ success: true, bookingId })
  } catch (err) {
    console.error("[API/booking] Error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
