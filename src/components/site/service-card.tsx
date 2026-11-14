import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/config/site";
import Icon from "@/components/icon";
import { card } from "@/components/ui";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className={`${card} group block`}>
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-navy-900">{service.short}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
