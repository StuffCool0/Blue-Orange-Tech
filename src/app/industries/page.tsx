import type { Metadata } from "next";
import { industries } from "@/config/site";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import Icon from "@/components/icon";
import { card, container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Tailored IT solutions for healthcare, finance, retail, education, manufacturing, construction, professional services and hospitality.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Fluent in your industry."
        sub="Every sector has its own systems, regulators and rhythm. We tailor our solutions to how your industry actually operates — not a generic template."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />

      <section className={`${container} py-20`}>
        <div className="grid gap-6 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 60}>
              <div className={`${card} flex h-full items-start gap-5`}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-navy-900">{ind.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-slate-500">
            Don't see your sector? Our approach transfers — tell us about your business and we'll
            show you how we'd support it.
          </p>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
