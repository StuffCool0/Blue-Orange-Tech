import Link from "next/link";
import { btnPrimary, container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className={`${container} flex min-h-[70vh] flex-col items-center justify-center py-32 text-center`}>
      <p className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-7xl font-bold text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">This page took an unplanned detour.</h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        The page you're looking for doesn't exist or has moved. Let's get you back on track.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className={btnPrimary}>
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
