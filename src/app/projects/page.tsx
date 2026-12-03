import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { projects, services } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import { card, container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "A selection of IT projects delivered by Blue Orange Tech — network modernisation, ERP builds, cloud migrations, security overhauls and managed IT.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects that moved the needle."
        sub="A snapshot of the outcomes we deliver. Replace these sample case studies with your own as your portfolio grows."
        crumbs={[{ label: "Projects", href: "/projects" }]}
      />

      <section className={`${container} py-20`}>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => {
            const service = services.find((s) => s.slug === p.serviceSlug);
            return (
              <Reveal key={p.title} delay={i * 70}>
                <article className={`${card} flex h-full flex-col`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
                      {p.industry}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{p.year}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-navy-900">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.summary}</p>

                  <ul className="mt-5 space-y-2">
                    {p.results.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                    {service ? (
                      <Link
                        href={`/services/${service.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                      >
                        {service.short}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTABand
        title="Your project could be next."
        sub="Whether it's a network rebuild or a custom platform, it starts with a conversation."
      />
    </>
  );
}
