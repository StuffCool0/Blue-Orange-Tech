"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, MessageCircle, RotateCcw } from "lucide-react";
import { btnPrimary, container } from "@/components/ui";
import { whatsappHref } from "@/config/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className={`${container} flex min-h-[70vh] flex-col items-center justify-center py-32 text-center`}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
        <AlertTriangle className="h-8 w-8" />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-navy-900">Something went wrong.</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        We hit an unexpected error while loading this page. Please try again — if it keeps
        happening, contact us and we&apos;ll help right away.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={reset} className={btnPrimary}>
          <RotateCcw className="h-4 w-4" />
          Try again
        </button>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
        >
          Contact us
        </Link>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
