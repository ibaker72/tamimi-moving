import { NextRequest, NextResponse } from "next/server"
import { quoteSchema } from "@/lib/validations/quote.schema"
import { sendToOpenClaw } from "@/lib/openclaw"
import { sendConfirmationEmail } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = quoteSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Save to Supabase (when configured)
    let leadId: string | null = null
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js")
        const supabase = createClient(supabaseUrl, supabaseKey)

        const { data: lead } = await supabase
          .from("leads")
          .insert({
            source: "quote_form",
            name: data.name,
            phone: data.phone,
            email: data.email,
            notes: data.notes,
            metadata: {
              move_type: data.move_type,
              move_date: data.move_date,
              origin_zip: data.origin_zip,
              destination_zip: data.destination_zip,
              num_rooms: data.num_rooms,
              extras: data.extras,
            },
          })
          .select("id")
          .single()

        if (lead) {
          leadId = lead.id
          await supabase.from("quotes").insert({
            lead_id: leadId,
            move_type: data.move_type,
            move_date: data.move_date,
            origin_zip: data.origin_zip,
            destination_zip: data.destination_zip,
            num_rooms: data.num_rooms,
            extras: data.extras,
          })
        }
      }
    } catch (dbErr) {
      console.error("[API/quote] DB error (non-blocking):", dbErr)
    }

    // Fire OpenClaw webhook (non-blocking)
    sendToOpenClaw({
      name: data.name,
      phone: data.phone,
      email: data.email,
      move_date: data.move_date,
      origin_zip: data.origin_zip,
      destination_zip: data.destination_zip,
      move_type: data.move_type,
      notes: data.notes,
      source: "quote_form",
      tags: ["quote_form", data.move_type, "high_intent"],
    }).catch(() => {})

    // Send confirmation email (non-blocking)
    sendConfirmationEmail(data.email, data.name, "quote").catch(() => {})

    return NextResponse.json({ success: true, leadId })
  } catch (err) {
    console.error("[API/quote] Error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
