import type { Metadata } from "next";
import { Check, Phone, Siren } from "lucide-react";
import { faqs, site, supportPlans } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import Faq from "@/components/site/faq";
import TicketForm from "@/components/site/ticket-form";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "IT Support & Service Plans",
  description:
    "Managed IT support plans, 24/7 emergency response and a support request form — helpdesk services for Bhubaneswar businesses and beyond.",
};

const steps = [
  { n: "1", title: "Log a request", text: "Submit the form, call, or WhatsApp us — whichever is fastest for you." },
  { n: "2", title: "We triage", text: "A technician is assigned and your issue is prioritised by business impact." },
  { n: "3", title: "We resolve", text: "Most issues are fixed remotely on first contact; on-site when needed." },
  { n: "4", title: "We follow up", text: "You get a summary of what happened and how to prevent a repeat." },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Help that answers. Support that owns it."
        sub="From a dead laptop to a downed server, one team owns your problem until it's resolved — no ticket ping-pong between vendors."
        crumbs={[{ label: "Support", href: "/support" }]}
      />

      {/* Plans */}
      <section className={`${container} py-20`}>
        <Reveal>
          <h2 className="text-center text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Support plans for every stage
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600">
            All plans are custom-quoted to your environment. Book a free assessment and we'll
            recommend the right level.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {supportPlans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 90}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border bg-white p-8 shadow-sm ${
                  plan.featured
                    ? "border-brand-500 shadow-xl shadow-brand-500/10 ring-1 ring-brand-500"
                    : "border-slate-200"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                ) : null}
                <h3 className="text-lg font-bold text-navy-900">{plan.name}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{plan.blurb}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600"
                      : "border border-slate-300 text-navy-900 hover:border-brand-500 hover:text-brand-600"
                  }`}
                >
                  Get a quote
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-20">
        <div className={container}>
          <Reveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              How support works
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ticket form + emergency */}
      <section className={`${container} grid items-start gap-10 py-20 lg:grid-cols-5`}>
        <div className="space-y-6 lg:col-span-2">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Raise a support request
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Existing managed clients get the fastest response through the helpdesk line or email —
              this form works for everyone, including new enquiries.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <Siren className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-red-700">Emergency? Down systems?</h3>
              </div>
              <p className="mt-3 text-sm text-red-600/90">
                Managed clients with after-hours cover: call the emergency line immediately.
              </p>
              <a
                href={site.contact.phoneHref}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <Phone className="h-4 w-4" />
                {site.contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-3">
          <TicketForm />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className={container}>
          <Reveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Support questions, answered
            </h2>
          </Reveal>
          <div className="mt-12">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CTABand
        title="Want support before you have a problem?"
        sub="That's what managed IT is for. Book a free assessment and we'll show you the gaps."
      />
    </>
  );
}
