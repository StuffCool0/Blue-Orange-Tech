"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2, Phone, Send } from "lucide-react";
import { services, site } from "@/config/site";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
const label = "mb-1.5 block text-sm font-medium text-navy-900";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("success");
      form.reset();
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
        <h3 className="mt-4 text-xl font-bold text-navy-900">Message received</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          Thanks for reaching out — one of our engineers will get back to you within one business
          day.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
          <a
            href={site.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
          >
            <Phone className="h-4 w-4" />
            Call us instead
          </a>
        </div>
        <Link
          href="/services"
          className="mt-4 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
        >
          Explore our services
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-busy={status === "sending"}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Full name *</label>
          <input
            id="cf-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Jane Smith"
            className={input}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email *</label>
          <input
            id="cf-email"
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
          <label htmlFor="cf-phone" className={label}>Phone</label>
          <input
            id="cf-phone"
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
          <label htmlFor="cf-company" className={label}>Company</label>
          <input
            id="cf-company"
            name="company"
            maxLength={160}
            autoComplete="organization"
            placeholder="Acme Pvt Ltd"
            className={input}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-service" className={label}>Service you need help with</label>
          <select id="cf-service" name="service" className={input} defaultValue="">
            <option value="">General enquiry</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>How can we help? *</label>
          <textarea
            id="cf-message"
            name="message"
            required
            rows={5}
            maxLength={4000}
            placeholder="Tell us about your project or the problem you're facing…"
            className={input}
          />
        </div>
      </div>

      {/* Honeypot — hidden from humans, catches bots */}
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
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p className="mt-3 text-xs text-slate-500">
        We&apos;ll only use your details to respond to your enquiry. No spam, ever.
      </p>
    </form>
  );
}
