import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Clock } from "lucide-react";
import { services, site } from "@/config/site";
import { Logo, container } from "@/components/ui";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.address
)}`;

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className={`${container} grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {site.description}
          </p>
          <p className="mt-4 text-xs text-slate-400">{site.location}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-slate-400 transition hover:text-brand-400">
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="text-slate-400 transition hover:text-brand-400">About Us</Link></li>
            <li><Link href="/products" className="text-slate-400 transition hover:text-brand-400">Products We Supply</Link></li>
            <li><Link href="/quote" className="text-slate-400 transition hover:text-brand-400">Request a Quotation</Link></li>
            <li><Link href="/industries" className="text-slate-400 transition hover:text-brand-400">Industries</Link></li>
            <li><Link href="/projects" className="text-slate-400 transition hover:text-brand-400">Projects</Link></li>
            <li><Link href="/support" className="text-slate-400 transition hover:text-brand-400">Support</Link></li>
            <li><Link href="/contact" className="text-slate-400 transition hover:text-brand-400">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a href={site.contact.phoneHref} className="text-slate-400 transition hover:text-brand-400">
                {site.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a href={`mailto:${site.contact.email}`} className="text-slate-400 transition hover:text-brand-400">
                {site.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-brand-400"
              >
                {site.contact.address}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span className="text-slate-400">{site.contact.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className={`${container} flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-400 sm:flex-row`}>
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>{site.tagline} — {site.location}</p>
            <a
              href="#main-content"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-semibold text-slate-400 transition hover:border-brand-400/40 hover:text-brand-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
