// Placeholder: wire up Twilio when ready
// npm install twilio

export async function sendSmsConfirmation(
  to: string,
  message: string
): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const from = process.env.TWILIO_PHONE_FROM

  if (!accountSid || !authToken || !from) {
    console.warn("[SMS] Twilio credentials not set — skipping SMS")
    return
  }

  try {
    // Uncomment when Twilio is configured:
    // const twilio = require('twilio')(accountSid, authToken)
    // await twilio.messages.create({ body: message, from, to })
    console.log(`[SMS] Would send to ${to}: "${message}"`)
  } catch (err) {
    console.error("[SMS] Send error:", err)
  }
}
