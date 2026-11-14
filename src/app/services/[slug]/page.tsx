import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { services, site } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import ServiceCard from "@/components/site/service-card";
import Icon from "@/components/icon";
import { btnPrimary, card, container } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.short}
        title={service.title}
        sub={service.tagline}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.short, href: `/services/${service.slug}` },
        ]}
      />

      {/* Overview + what's included */}
      <section className={`${container} grid items-start gap-12 py-20 lg:grid-cols-5`}>
        <div className="lg:col-span-3">
          <Reveal>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Icon name={service.icon} className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              {service.title} for growing businesses
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {service.overview.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-2">
          <div className={`${card} border-l-4 border-l-brand-500`}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              What's included
            </h3>
            <ul className="mt-4 space-y-3">
              {service.features.map((f) => (
                <li key={f.title} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {f.title}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Feature detail */}
      <section className="bg-slate-50 py-20">
        <div className={container}>
          <Reveal>
            <h2 className="text-center text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              How we deliver it
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <div className={`${card} h-full`}>
                  <h3 className="font-semibold text-navy-900">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className={btnPrimary}>
              Discuss your {service.short.toLowerCase()} needs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className={`${container} py-20`}>
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Related services
            </h2>
            <Link href="/services" className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:inline-flex">
              <ArrowLeft className="h-4 w-4" />
              All services
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s, i) => (
            <Reveal key={s.slug} delay={i * 80}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        title={`Ready to talk ${service.short.toLowerCase()}?`}
        sub={`Tell us where you are today — we'll map the fastest route to where you want to be. Or call us on ${site.contact.phone}.`}
      />
    </>
  );
}
