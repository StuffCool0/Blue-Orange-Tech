import type { Metadata } from "next";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import QuoteRequestView from "@/components/site/quote-form";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description:
    "Add IT products to your quote list and request a formal quotation — laptops, servers, networking, CCTV, printers and software licences, quoted within one business day.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quotations"
        title="Request a quotation."
        sub="Add products to your quote list — or just describe what you need. We'll send a formal, itemised quotation within one business day."
        crumbs={[{ label: "Quote", href: "/quote" }]}
      />

      <section className={`${container} py-16 sm:py-20`}>
        <Reveal>
          <QuoteRequestView />
        </Reveal>
      </section>
    </>
  );
}
