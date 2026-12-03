import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Quote, Star } from "lucide-react";
import { industries, productCategories, services, site, testimonials, whyChooseUs, expectations } from "@/config/site";
import Icon from "@/components/icon";
import Reveal from "@/components/site/reveal";
import ServiceCard from "@/components/site/service-card";
import StatsBand from "@/components/site/stats-band";
import CTABand from "@/components/site/cta-band";
import { SectionHeading, btnOutline, btnPrimary, btnSecondary, card, container } from "@/components/ui";

const statusRows = [
  { name: "Firewall", status: "Active" },
  { name: "VPN Tunnel", status: "Connected" },
  { name: "Server Cluster", status: "Operational" },
  { name: "Nightly Backup", status: "Completed" },
  { name: "Threat Monitor", status: "Scanning" },
];

const processSteps = [
  { n: "01", title: "Discover", text: "We assess your environment, goals and risks before recommending anything." },
  { n: "02", title: "Design", text: "You receive a clear solution architecture, scope and transparent pricing." },
  { n: "03", title: "Deliver", text: "Certified engineers implement with minimal disruption to your operations." },
  { n: "04", title: "Support", text: "We monitor, maintain and improve your systems long after go-live." },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: site.url,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
    description: site.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ------------------------------- Hero ------------------------------- */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-brand-500/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -right-24 h-[420px] w-[420px] rounded-full bg-brand-600/15 blur-3xl" aria-hidden="true" />

        <div className={`${container} relative grid items-center gap-14 pb-20 pt-32 lg:grid-cols-2 lg:pb-28 lg:pt-40`}>
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <Star className="h-3.5 w-3.5" />
              Your Complete IT Partner
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Powering Businesses Through{" "}
              <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                Smarter Technology.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              IT infrastructure, software development, networking, cybersecurity and business
              technology solutions — all under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className={btnPrimary}>
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className={btnSecondary}>
                Contact Us
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {["Certified engineers", "24/7 monitoring & support", "Fast response times"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Status panel visual (decorative) */}
          <div className="relative animate-fade-up [animation-delay:200ms]" aria-hidden="true">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-1.5 pb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 text-xs font-medium text-slate-400">network-status — blue-orange-tech</span>
              </div>
              <div className="space-y-2.5">
                {statusRows.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    <span>{r.name}</span>
                    <span className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-white/5 bg-white/5 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Uptime — last 90 days</span>
                  <span className="font-semibold text-brand-300">99.9%</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10">
                  <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
                </div>
              </div>
            </div>

            <div className="absolute -left-4 -top-7 hidden rounded-2xl bg-white p-4 shadow-2xl md:block lg:-left-7">
              <p className="text-2xl font-bold text-navy-900">99.9%</p>
              <p className="text-xs text-slate-500">Avg. client uptime</p>
            </div>
            <div className="absolute -bottom-6 right-2 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-2xl md:flex">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy-900">24/7 Monitoring</p>
                <p className="text-xs text-slate-500">All systems normal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* ----------------------------- Services ----------------------------- */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Everything IT. One Partner."
              sub="Complete technology solutions to help your business grow — delivered by one accountable team."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Why choose us -------------------------- */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why Blue Orange Tech"
              title="Technology handled properly, from day one."
              sub="We built Blue Orange Tech around a simple idea: businesses shouldn't need to think about their technology — it should just work, securely, every day."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {whyChooseUs.map((w) => (
                <li key={w} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {w}
                </li>
              ))}
            </ul>
            <Link href="/about" className={`${btnOutline} mt-8`}>
              More about us
              <ArrowRight className="h-4 w-4" />
            </Link>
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

      {/* ------------------------------ Process ----------------------------- */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="A proven path from problem to solved."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.n} delay={i * 90}>
                <div className={`${card} h-full`}>
                  <p className="text-sm font-bold tracking-widest text-brand-500">{step.n}</p>
                  <h3 className="mt-3 text-lg font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- Industries ---------------------------- */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className={container}>
          <Reveal>
            <SectionHeading
              eyebrow="Industries we serve"
              title="Fluent in your industry."
              sub="From clinics to construction sites, we tailor solutions to how your sector actually operates."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 60}>
                <Link
                  href="/industries"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={ind.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-navy-900">{ind.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/industries" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
              See how we help your industry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------- Products teaser -------------------------- */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Reveal>
            <SectionHeading
              eyebrow="Products & supply"
              title="We don't just service IT — we supply it."
              sub="Business-grade hardware, software and licences from the brands you trust — quoted for your exact needs, delivered and installed by our engineers."
            />
          </Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {productCategories.map((c, i) => (
              <Reveal key={c.id} delay={i * 60}>
                <Link
                  href="/products"
                  className="group flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:border-brand-300 hover:shadow-lg"
                >
                  <Icon name={c.icon} className="h-4.5 w-4.5 text-brand-500 transition group-hover:text-brand-600" />
                  {c.name}
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
              Browse the full product catalogue & request a quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------- Testimonials --------------------------- */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Reveal>
            <SectionHeading
              eyebrow="Client words"
              title="Trusted by businesses that can't afford downtime."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name + i} delay={i * 90}>
                <figure className={`${card} h-full`}>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-brand-200" />
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
