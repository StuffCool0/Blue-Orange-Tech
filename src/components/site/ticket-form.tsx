"use client";

import { useState } from "react";
import { CheckCircle2, LifeBuoy, Loader2 } from "lucide-react";
import { site } from "@/config/site";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
const label = "mb-1.5 block text-sm font-medium text-navy-900";

const categories = ["Hardware", "Network / Internet", "Software", "Email & Accounts", "Security", "Cloud", "Other"];
const priorities = ["Low", "Medium", "High", "Critical"];

type Status = "idle" | "sending" | "success" | "error";

export default function TicketForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/support", {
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
        <h3 className="mt-4 text-xl font-bold text-navy-900">Ticket logged</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          Your support request is in the queue. Our helpdesk will contact you shortly with a
          reference and next steps.
        </p>
        <button
          type="button"
          className="mt-6 rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
          onClick={() => setStatus("idle")}
        >
          Log another ticket
        </button>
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
          <label htmlFor="tf-name" className={label}>Full name *</label>
          <input
            id="tf-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Jane Smith"
            className={input}
          />
        </div>
        <div>
          <label htmlFor="tf-email" className={label}>Email *</label>
          <input
            id="tf-email"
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
          <label htmlFor="tf-category" className={label}>Category *</label>
          <select id="tf-category" name="category" required className={input} defaultValue="Hardware">
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tf-priority" className={label}>Priority *</label>
          <select id="tf-priority" name="priority" required className={input} defaultValue="Medium">
            {priorities.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tf-subject" className={label}>Subject *</label>
          <input
            id="tf-subject"
            name="subject"
            required
            maxLength={200}
            placeholder="e.g. Office Wi-Fi dropping out"
            className={input}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tf-description" className={label}>What&apos;s happening? *</label>
          <textarea
            id="tf-description"
            name="description"
            required
            rows={5}
            maxLength={4000}
            placeholder="Describe the issue, when it started, and any error messages you see…"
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
          <LifeBuoy className="h-4 w-4" />
        )}
        {status === "sending" ? "Submitting…" : "Submit Support Request"}
      </button>
      <p className="mt-3 text-xs text-slate-500">
        Critical issue? Call us on{" "}
        <a href={site.contact.phoneHref} className="font-semibold text-brand-600 hover:text-brand-700">
          {site.contact.phone}
        </a>{" "}
        for the fastest response.
      </p>
    </form>
  );
}
