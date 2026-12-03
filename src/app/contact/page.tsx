import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import ContactForm from "@/components/site/contact-form";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to Blue Orange Tech about your next IT project. Phone, email, WhatsApp or the contact form — we respond within one business day.",
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.address
)}`;

const infoCards = [
  { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
  { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { icon: MapPin, label: "Office", value: site.contact.address, href: mapsHref, external: true },
  { icon: Clock, label: "Hours", value: site.contact.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your technology."
        sub="Tell us what you're trying to achieve — or what's going wrong — and one of our engineers will respond within one business day."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section className={`${container} grid items-start gap-10 py-20 lg:grid-cols-5`}>
        {/* Info */}
        <div className="space-y-4 lg:col-span-2">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoCards.map((c) => (
                <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{c.label}</p>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.external ? "_blank" : undefined}
                        rel={c.external ? "noopener noreferrer" : undefined}
                        className="mt-0.5 block text-sm font-semibold text-navy-900 transition hover:text-brand-600"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-navy-900">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 transition hover:shadow-lg"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy-900">Chat on WhatsApp</p>
                <p className="text-xs text-slate-600">Quick questions? Message us anytime.</p>
              </div>
            </a>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={150} className="lg:col-span-3">
          <ContactForm />
        </Reveal>
      </section>

      {/* Location + map */}
      <section className={`${container} pb-20`}>
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="relative overflow-hidden bg-navy-900 px-8 py-12 text-center sm:px-12 lg:text-left">
                <div className="bg-grid absolute inset-0" aria-hidden="true" />
                <div className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 lg:mx-0">
                    <MapPin className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                    Based in Bhubaneswar. Serving Odisha &amp; beyond.
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300 lg:mx-0">
                    {site.contact.address} — on-site across Bhubaneswar, remote support across
                    India.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-100"
                    >
                      <Navigation className="h-4 w-4" />
                      Get directions
                    </a>
                    <a
                      href={site.contact.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4" />
                      {site.contact.phone}
                    </a>
                  </div>
                </div>
              </div>
              <div className="min-h-[320px] bg-slate-100">
                <iframe
                  title="Map showing Blue Orange Tech at Panchasakha Nagar, Bhubaneswar"
                  src="https://www.google.com/maps?q=Panchasakha%20Nagar%2C%20Bhubaneswar%2C%20Odisha&output=embed"
                  className="h-full min-h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
