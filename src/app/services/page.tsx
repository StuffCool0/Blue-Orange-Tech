import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import Icon from "@/components/icon";
import { btnOutline, container } from "@/components/ui";

export const metadata: Metadata = {
  title: "IT Services",
  description:
    "Managed IT, networking, software development, cybersecurity, cloud & DevOps and IT consulting — every technology service your business needs, under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything IT. One Partner."
        sub="Complete technology solutions to help your business grow. Explore each service in detail below."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <section className={`${container} space-y-8 py-20`}>
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article
              className={`grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-brand-200 hover:shadow-xl lg:grid-cols-5 lg:p-10 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-2">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h2 className="mt-5 text-2xl font-bold tracking-tight text-navy-900">{s.title}</h2>
                <p className="mt-2 font-medium text-brand-600">{s.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{s.overview[0]}</p>
                <Link href={`/services/${s.slug}`} className={`${btnOutline} mt-6`}>
                  Explore {s.short}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  What's included
                </h3>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f.title} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      {f.title}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <CTABand
        title="Not sure which service you need?"
        sub="Describe the problem in plain English — we'll point you in the right direction, free of charge."
      />
    </>
  );
}
