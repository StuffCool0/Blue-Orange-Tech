import type { Metadata } from "next";
import PageHero from "@/components/site/page-hero";
import CTABand from "@/components/site/cta-band";
import Reveal from "@/components/site/reveal";
import ProductsCatalogue from "@/components/site/products-catalogue";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "IT Products We Supply",
  description:
    "Business-grade IT products supplied, installed and supported — laptops, servers, networking, firewalls, CCTV, access control, printers, UPS and software licences. Request a quotation online.",
};

const steps = [
  { n: "1", title: "Add products", text: "Browse the catalogue and add what you need to your quote list." },
  { n: "2", title: "Send your request", text: "Tell us who you are and anything that helps us quote accurately." },
  { n: "3", title: "Get your quotation", text: "A formal quotation lands in your inbox — usually within one business day." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & supply"
        title="Business-grade IT products, quoted right."
        sub="We don't just service IT — we supply it. Hardware, software and licences from the brands you trust, delivered and installed by our engineers. Add products to your quote list and we'll send a formal quotation."
        crumbs={[{ label: "Products", href: "/products" }]}
      />

      {/* How quoting works */}
      <section className={`${container} pt-16`}>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                  {s.n}
                </span>
                <div>
                  <h2 className="font-semibold text-navy-900">{s.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Catalogue */}
      <section className={`${container} py-14`}>
        <ProductsCatalogue />
      </section>

      <CTABand
        title="Can't find what you're after?"
        sub="We source almost anything IT — tell us the product or the problem and we'll come back with options and pricing."
      />
    </>
  );
}
