import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/store";

function clean(v: unknown, max = 2000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot: bots fill hidden fields — accept silently, store nothing.
    if (clean(body.website)) {
      return NextResponse.json({ ok: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const message = clean(body.message, 4000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email and message." },
        { status: 400 }
      );
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "That email address doesn't look right." },
        { status: 400 }
      );
    }

    await addEnquiry({
      name,
      email,
      phone: clean(body.phone, 40) || undefined,
      company: clean(body.company, 160) || undefined,
      service: clean(body.service, 120) || undefined,
      message,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message. Please call us instead." },
      { status: 500 }
    );
  }
}
