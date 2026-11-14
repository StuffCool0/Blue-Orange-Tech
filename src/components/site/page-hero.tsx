import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { container } from "@/components/ui";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  sub,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div className={`${container} relative pb-16 pt-32 sm:pt-36`}>
        <nav className="flex items-center gap-1 text-xs font-medium text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-brand-400">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1">
              <ChevronRight className="h-3 w-3" />
              <Link href={c.href} className="transition hover:text-brand-400">{c.label}</Link>
            </span>
          ))}
        </nav>
        {eyebrow ? (
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {sub ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{sub}</p> : null}
      </div>
    </section>
  );
}
