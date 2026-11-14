"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText, Menu, MessageCircle, Phone, X } from "lucide-react";
import { services, site, whatsappHref } from "@/config/site";
import { useQuoteCart } from "@/components/site/quote-cart";
import Icon from "@/components/icon";
import { Logo, container } from "@/components/ui";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
];

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function linkClass(href: string, pathname: string) {
  const active = isActive(href, pathname);
  return `rounded-full px-3 py-2 text-sm font-medium transition ${
    active ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
  }`;
}

function mobileLinkClass(href: string, pathname: string) {
  const active = isActive(href, pathname);
  return `flex items-center justify-between rounded-xl px-3 py-2.5 font-medium transition ${
    active ? "bg-brand-50 text-brand-600" : "text-navy-900 hover:bg-slate-50"
  }`;
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const cart = useQuoteCart();

  // Add depth to the sticky header once the page starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the visitor navigates.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Prevent the page behind the mobile menu from scrolling.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur transition-shadow ${
        scrolled ? "border-slate-200 shadow-lg shadow-navy-900/5" : "border-slate-200/70"
      }`}
    >
      <div className={`${container} flex h-16 items-center justify-between`}>
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <Link
            href="/"
            className={linkClass("/", pathname)}
            aria-current={isActive("/", pathname) ? "page" : undefined}
          >
            Home
          </Link>

          <div className="group relative">
            <Link
              href="/services"
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${
                pathname.startsWith("/services")
                  ? "bg-brand-50 text-brand-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
              }`}
              aria-current={pathname.startsWith("/services") ? "page" : undefined}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid w-[560px] grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-navy-900/10">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50 focus:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon name={s.icon} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-navy-900">{s.short}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                        {s.tagline}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(l.href, pathname)}
              aria-current={isActive(l.href, pathname) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <a
            href={site.contact.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-brand-500" />
            {site.contact.phone}
          </a>
          <Link
            href="/quote"
            className="relative rounded-full p-2.5 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900"
            aria-label={`Quote list (${cart.items.length} products)`}
          >
            <FileText className="h-5 w-5" />
            {cart.items.length > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                {cart.items.length}
              </span>
            ) : null}
          </Link>
          <Link
            href="/quote"
            className="ml-1 inline-flex items-center rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-600"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          className="rounded-lg p-2 text-navy-900 transition hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <Link
              href="/"
              className={mobileLinkClass("/", pathname)}
              onClick={() => setOpen(false)}
              aria-current={isActive("/", pathname) ? "page" : undefined}
            >
              Home
            </Link>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 font-medium text-navy-900 transition hover:bg-slate-50"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              aria-controls="mobile-services"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {servicesOpen ? (
              <div id="mobile-services" className="ml-3 border-l border-slate-200 pl-3">
                <Link
                  href="/services"
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-600 hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  All Services
                </Link>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    {s.short}
                  </Link>
                ))}
              </div>
            ) : null}
            {links.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={mobileLinkClass(l.href, pathname)}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href, pathname) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/quote"
            className="mt-3 flex items-center justify-center rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-500/25"
            onClick={() => setOpen(false)}
          >
            {cart.items.length > 0
              ? `Get a Quote (${cart.items.length} product${cart.items.length === 1 ? "" : "s"})`
              : "Get a Quote"}
          </Link>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Need help now?
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={site.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
              >
                <Phone className="h-4 w-4" />
                Call us
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">{site.contact.address}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
