// Placeholder: wire up Resend (resend.com) when ready
// npm install resend

export async function sendConfirmationEmail(
  to: string,
  name: string,
  type: "quote" | "contact" | "booking"
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.warn("[Email] RESEND_API_KEY not set — skipping email")
    return
  }

  const subjects = {
    quote: "We received your quote request — Tamimi Moving",
    contact: "Thanks for reaching out — Tamimi Moving",
    booking: "Your booking is confirmed — Tamimi Moving",
  }

  try {
    // Uncomment when Resend is configured:
    // const { Resend } = await import('resend')
    // const resend = new Resend(apiKey)
    // await resend.emails.send({
    //   from: process.env.EMAIL_FROM ?? 'noreply@tamimimoving.com',
    //   to,
    //   subject: subjects[type],
    //   html: `<p>Hi ${name}, thank you for contacting Tamimi Moving! We'll be in touch shortly.</p>`,
    // })
    console.log(`[Email] Would send "${subjects[type]}" to ${to}`)
  } catch (err) {
    console.error("[Email] Send error:", err)
  }
}
