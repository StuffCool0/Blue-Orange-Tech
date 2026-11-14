import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/config/site";
import { btnPrimary, btnSecondary, container } from "@/components/ui";
import Reveal from "./reveal";

export default function CTABand({
  title = "Let's Build Your Technology Future.",
  sub = "Talk to our IT experts about your next project — we'll respond within one business day.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className={`${container} py-16 sm:py-20`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center sm:px-12">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -top-24 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">{sub}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className={btnPrimary}>
                Request a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={site.contact.phoneHref} className={btnSecondary}>
                <Phone className="h-4 w-4" />
                {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
