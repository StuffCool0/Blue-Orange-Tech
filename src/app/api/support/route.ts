import { NextResponse } from "next/server";
import { addTicket } from "@/lib/store";

function clean(v: unknown, max = 2000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (clean(body.website)) {
      return NextResponse.json({ ok: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const subject = clean(body.subject, 200);
    const description = clean(body.description, 4000);
    const category = clean(body.category, 60) || "Other";
    const priority = clean(body.priority, 20) || "Medium";

    if (!name || !email || !subject || !description) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "That email address doesn't look right." },
        { status: 400 }
      );
    }

    await addTicket({ name, email, subject, description, category, priority });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn't log your ticket. Please call us instead." },
      { status: 500 }
    );
  }
}
