import { NextRequest, NextResponse } from "next/server"
import { SERVICE_AREA_ZIPS } from "@/lib/constants"

export async function GET(req: NextRequest) {
  const zip = req.nextUrl.searchParams.get("zip")?.trim()

  if (!zip || !/^\d{5}$/.test(zip)) {
    return NextResponse.json(
      { error: "Please provide a valid 5-digit ZIP code" },
      { status: 400 }
    )
  }

  const covered = SERVICE_AREA_ZIPS.includes(zip)

  return NextResponse.json({
    zip,
    covered,
    message: covered
      ? `Great news! We service ZIP code ${zip}. Get a free quote today!`
      : `We don't currently list ${zip} in our primary service area, but we may still be able to help. Please call us at (555) 867-5309 to confirm.`,
  })
}
