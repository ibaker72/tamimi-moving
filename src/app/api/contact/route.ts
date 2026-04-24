import { NextRequest, NextResponse } from "next/server"
import { contactSchema } from "@/lib/validations/contact.schema"
import { sendToOpenClaw } from "@/lib/openclaw"
import { sendConfirmationEmail } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Save to Supabase (when configured)
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js")
        const supabase = createClient(supabaseUrl, supabaseKey)

        const { data: lead } = await supabase
          .from("leads")
          .insert({ source: "contact_form", name: data.name, phone: data.phone, email: data.email })
          .select("id")
          .single()

        if (lead) {
          await supabase.from("contact_messages").insert({
            lead_id: lead.id,
            message: data.message,
          })
        }
      }
    } catch (dbErr) {
      console.error("[API/contact] DB error (non-blocking):", dbErr)
    }

    sendToOpenClaw({
      name: data.name,
      phone: data.phone,
      email: data.email,
      notes: data.message,
      source: "contact_form",
      tags: ["contact_form"],
    }).catch(() => {})

    sendConfirmationEmail(data.email, data.name, "contact").catch(() => {})

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("[API/contact] Error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
