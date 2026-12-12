import { NextResponse } from "next/server";

// Set RSVP_WEBHOOK_URL in .env.local (e.g. a Google Apps Script web-app URL)
// to store responses in a Google Sheet. Without it, responses are logged.
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || typeof data.name !== "string" || !data.name.trim()) {
    return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
  }

  const entry = { ...data, receivedAt: new Date().toISOString() };
  const hook = process.env.RSVP_WEBHOOK_URL;

  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });
    if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    console.log("RSVP received:", entry);
  }
  return NextResponse.json({ ok: true });
}
