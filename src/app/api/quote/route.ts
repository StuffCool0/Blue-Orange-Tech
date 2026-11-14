import { NextResponse } from "next/server";
import { products } from "@/config/site";
import { addQuote } from "@/lib/store";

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

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name and email." },
        { status: 400 }
      );
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "That email address doesn't look right." },
        { status: 400 }
      );
    }

    // Only accept items that match the real catalogue.
    const requested: { id: unknown; name: unknown; category: unknown }[] = Array.isArray(
      body.items
    )
      ? body.items
      : [];
    const items = requested
      .map((it) => ({
        id: clean(it?.id, 80),
        name: clean(it?.name, 160),
        category: clean(it?.category, 80),
      }))
      .filter((it) => it.id && products.some((p) => p.id === it.id));

    await addQuote({
      name,
      email,
      phone: clean(body.phone, 40) || undefined,
      company: clean(body.company, 160) || undefined,
      message: clean(body.message, 4000) || undefined,
      items,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your request. Please call us instead." },
      { status: 500 }
    );
  }
}
