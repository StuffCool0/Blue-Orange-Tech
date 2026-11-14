import type { Metadata } from "next";
import { Check, Target, Telescope } from "lucide-react";
import { expectations, site, whyChooseUs } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import StatsBand from "@/components/site/stats-band";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import Icon from "@/components/icon";
import { SectionHeading, card, container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a Bhubaneswar-based IT solutions company delivering infrastructure, software, cybersecurity and managed IT for businesses of every size.`,
};

const values = [
  { icon: "shield", title: "Reliability", text: "Systems that work, backups that restore, promises that hold." },
  { icon: "lock", title: "Security", text: "We treat your data like our own — protected by default." },
  { icon: "activity", title: "Transparency", text: "Plain English, clear scopes, no surprise invoices." },
  { icon: "handshake", title: "Partnership", text: "We win when your business grows. We plan like it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="The team businesses call when technology matters."
        sub="Bhubaneswar-based engineers and consultants making enterprise-grade IT accessible to businesses of every size."
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Story */}
      <section className={`${container} grid items-start gap-12 py-20 lg:grid-cols-2`}>
        <Reveal>
          <SectionHeading align="left" eyebrow="Our story" title="Built by engineers who hated watching IT hold businesses back." />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              {site.name} was founded in Bhubaneswar with a straightforward mission: give small and
              mid-sized businesses the same quality of technology that large enterprises enjoy —
              without the enterprise price tag or the enterprise runaround.
            </p>
            <p>
              Today we look after everything from a sole trader's laptop to multi-site networks,
              custom software platforms and cloud environments. What hasn't changed is how we work:
              understand the business first, then design the technology around it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="space-y-6">
          <div className={`${card} border-l-4 border-l-brand-500`}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-navy-900">Our Mission</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To make reliable, secure technology a genuine competitive advantage for every
              business we work with — delivered with honesty and measurable results.
            </p>
          </div>
          <div className={`${card} border-l-4 border-l-navy-900`}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                <Telescope className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-navy-900">Our Vision</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To be the most trusted technology partner in Odisha — the first call
              businesses make for anything IT, and the last call they ever need to make.
            </p>
          </div>
        </Reveal>
      </section>

      <StatsBand />

      {/* Values */}
      <section className={`${container} py-20`}>
        <Reveal>
          <SectionHeading eyebrow="What drives us" title="Values we actually operate by." />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className={`${card} h-full text-center`}>
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-slate-50 py-20">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why businesses choose us"
              title="One partner, accountable for all of it."
              sub="No more chasing three vendors to fix one problem. We design it, build it, secure it and support it."
            />
            <ul className="mt-8 space-y-3">
              {whyChooseUs.map((w) => (
                <li key={w} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8">
              <div className="bg-grid absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <h3 className="text-xl font-bold text-white">What you can expect</h3>
                <div className="mt-6 space-y-4">
                  {expectations.map((e) => (
                    <div key={e.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                        <Icon name={e.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">{e.title}</p>
                        <p className="mt-0.5 text-sm text-slate-400">{e.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
