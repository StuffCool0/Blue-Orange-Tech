"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, FileText, Loader2, MessageCircle, Phone, Send, X } from "lucide-react";
import { products, site, whatsappHref } from "@/config/site";
import { useQuoteCart } from "@/components/site/quote-cart";
import Icon from "@/components/icon";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
const label = "mb-1.5 block text-sm font-medium text-navy-900";

type Status = "idle" | "sending" | "success" | "error";

export default function QuoteRequestView() {
  const { items, ready, remove, clear } = useQuoteCart();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const cartProducts = products.filter((p) => items.includes(p.id));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items: cartProducts.map(({ id, name, category }) => ({ id, name, category })),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      clear();
      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-fade-in flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <h2 className="mt-4 text-xl font-bold text-navy-900">Quote request received</h2>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          Thanks — our team is preparing your formal quotation. Expect it in your inbox within one
          business day.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
            onClick={() => setStatus("idle")}
          >
            Request another quotation
          </button>
          <Link
            href="/products"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
          >
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-5">
      {/* Quote list */}
      <div className="space-y-5 lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2.5 font-bold text-navy-900">
            <FileText className="h-5 w-5 text-brand-500" />
            Your quote list
            {cartProducts.length > 0 ? (
              <>
                <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold text-white">
                  {cartProducts.length}
                </span>
                <button
                  type="button"
                  onClick={clear}
                  className="ml-auto text-xs font-semibold text-slate-400 transition hover:text-red-500"
                >
                  Clear all
                </button>
              </>
            ) : null}
          </h2>

          {!ready ? (
            <div className="mt-4 space-y-2.5" aria-hidden="true">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="flex animate-pulse items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3"
                >
                  <span className="h-9 w-9 shrink-0 rounded-lg bg-slate-200" />
                  <span className="flex-1 space-y-2">
                    <span className="block h-3 w-2/3 rounded-full bg-slate-200" />
                    <span className="block h-2.5 w-1/3 rounded-full bg-slate-200" />
                  </span>
                </div>
              ))}
              <span className="sr-only">Loading your saved quote list…</span>
            </div>
          ) : cartProducts.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-5 text-center">
              <p className="text-sm text-slate-500">
                Your quote list is empty — browse the catalogue and add products, or simply describe
                what you need in the form.
              </p>
              <Link
                href="/products"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {cartProducts.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                    <Icon name={p.icon} className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-900">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.brands}</p>
                  </div>
                  <button
                    onClick={() => remove(p.id)}
                    aria-label={`Remove ${p.name} from quote list`}
                    className="rounded-full p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-navy-900">Prefer to talk it through?</h3>
          <p className="mt-1.5 text-sm text-slate-600">
            For urgent or complex requirements, call us or message on WhatsApp.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={site.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
            >
              <Phone className="h-4 w-4" />
              {site.contact.phone}
            </a>
            <a
              href={whatsappHref("Hi Blue Orange Tech, I'd like a quotation for IT products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Details form */}
      <form
        onSubmit={onSubmit}
        aria-busy={status === "sending"}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3 sm:p-8"
      >
        <h2 className="font-bold text-navy-900">Your details</h2>
        <p className="mt-1 text-sm text-slate-500">
          We'll use these to send your formal quotation.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-name" className={label}>Full name *</label>
            <input
              id="qf-name"
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              placeholder="Jane Smith"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="qf-email" className={label}>Work email *</label>
            <input
              id="qf-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              placeholder="jane@company.com"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="qf-phone" className={label}>Phone</label>
            <input
              id="qf-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              maxLength={40}
              autoComplete="tel"
              placeholder="+91 98765 43210"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="qf-company" className={label}>Company</label>
            <input
              id="qf-company"
              name="company"
              maxLength={160}
              autoComplete="organization"
              placeholder="Acme Pvt Ltd"
              className={input}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="qf-message" className={label}>Quantities, brands or requirements</label>
            <textarea
              id="qf-message"
              name="message"
              rows={5}
              maxLength={4000}
              placeholder="e.g. 8 business laptops for a new office, preferred brand if any, needed within 3 weeks…"
              className={input}
            />
          </div>
        </div>

        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {status === "error" ? (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          {status === "sending" ? "Sending…" : "Send Quote Request"}
        </button>
        <p className="mt-3 text-xs text-slate-500">
          Formal quotation within one business day. No obligation, no spam.
        </p>
      </form>
    </div>
  );
}
