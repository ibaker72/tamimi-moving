export interface OpenClawLeadPayload {
  name: string
  phone?: string
  email?: string
  move_date?: string
  origin_zip?: string
  destination_zip?: string
  move_type?: string
  notes?: string
  source: "quote_form" | "contact_form" | "popup" | "book_now"
  tags?: string[]
}

export async function sendToOpenClaw(payload: OpenClawLeadPayload): Promise<void> {
  const webhookUrl = process.env.OPENCLAW_WEBHOOK_URL
  const apiKey = process.env.OPENCLAW_API_KEY

  if (!webhookUrl) {
    console.warn("[OpenClaw] OPENCLAW_WEBHOOK_URL not set — skipping webhook")
    return
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { "x-api-key": apiKey } : {}),
      },
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
        source_site: "tamimi-moving",
      }),
    })

    if (!res.ok) {
      console.error("[OpenClaw] Webhook responded with error:", res.status, await res.text())
    }
  } catch (err) {
    // Non-blocking: webhook failure must never break form submission
    console.error("[OpenClaw] Webhook error:", err)
  }
}
