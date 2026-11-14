import Link from "next/link";
import type { ReactNode } from "react";

/* Shared class recipes so buttons/cards stay identical everywhere */

export const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 hover:shadow-brand-600/30";

export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10";

export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600";

export const card =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="ePlanet — home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-950 shadow-md shadow-navy-900/20">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.6" fill="#247BFF" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.6"
            stroke="#8AB4FF"
            strokeWidth="1.4"
            transform="rotate(-25 12 12)"
          />
          <circle cx="19.8" cy="7.9" r="1.5" fill="#8AB4FF" />
        </svg>
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        <span className={light ? "text-brand-400" : "text-brand-500"}>e</span>planet
      </span>
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {sub ? (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>
          {sub}
        </p>
      ) : null}
    </div>
  );
}
