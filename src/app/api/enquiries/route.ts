import { NextResponse } from "next/server";

const allowedKeys = ["formType", "name", "phone", "email", "eventType", "package", "guests", "foodPreference", "eventDate", "notes", "sourcePage"] as const;
type Enquiry = Partial<Record<(typeof allowedKeys)[number], string>>;

export async function POST(request: Request) {
  let payload: Enquiry;
  try { payload = await request.json(); } catch { return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 }); }
  const clean: Enquiry = {};
  for (const key of allowedKeys) { const value = payload?.[key]; if (typeof value === "string") clean[key] = value.trim().slice(0, key === "notes" ? 1000 : 300); }
  if (!clean.name || clean.name.length < 2 || !clean.phone || clean.phone.replace(/\D/g, "").length < 10 || !clean.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return NextResponse.json({ success: false, message: "Please provide valid contact details." }, { status: 400 });
  }
  if (clean.eventDate) {
    const date = new Date(`${clean.eventDate}T00:00:00`); const today = new Date(); today.setHours(0,0,0,0);
    const max = new Date(today); max.setFullYear(max.getFullYear() + 3);
    if (Number.isNaN(date.getTime()) || date < today || date > max) return NextResponse.json({ success: false, message: "Event date must be today or within the next three years." }, { status: 400 });
  }
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!endpoint) return NextResponse.json({ success: false, saved: false, message: "Enquiry delivery is not configured yet. Please use the WhatsApp option." }, { status: 503 });
  try {
    const upstream = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(clean), cache: "no-store", signal: AbortSignal.timeout(15000) });
    const result = await upstream.json().catch(() => null);
    if (!upstream.ok || result?.saved !== true) return NextResponse.json({ success: false, saved: false, message: "The enquiry could not be confirmed as saved. Please use WhatsApp." }, { status: 502 });
    return NextResponse.json({ success: true, saved: true });
  } catch { return NextResponse.json({ success: false, saved: false, message: "The enquiry service is temporarily unavailable. Please use WhatsApp." }, { status: 502 }); }
}
