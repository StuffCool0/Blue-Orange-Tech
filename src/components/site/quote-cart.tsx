"use client";

import Link from "next/link";
import { useCallback, createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { FileText } from "lucide-react";

/* Quote list: products the visitor wants a quotation for.
   Persisted in localStorage so the list survives page loads. */

type QuoteCart = {
  items: string[]; // product ids
  ready: boolean; // false until the saved list has been read from storage
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
};

const QuoteCartContext = createContext<QuoteCart | null>(null);
const STORAGE_KEY = "technova-quote-cart";

export function QuoteCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setItems(parsed.filter((x) => typeof x === "string"));
    } catch {
      /* corrupted storage — start fresh */
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable (private mode) — cart just won't persist */
    }
  }, [items]);

  const add = useCallback((id: string) => setItems((prev) => (prev.includes(id) ? prev : [...prev, id])), []);
  const remove = useCallback((id: string) => setItems((prev) => prev.filter((x) => x !== id)), []);
  const clear = useCallback(() => setItems([]), []);
  const has = useCallback((id: string) => items.includes(id), [items]);

  return (
    <QuoteCartContext.Provider value={{ items, ready, add, remove, clear, has }}>
      <span className="sr-only" role="status" aria-live="polite">
        {items.length > 0
          ? `${items.length} product${items.length === 1 ? "" : "s"} in your quote list`
          : ""}
      </span>
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart(): QuoteCart {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) throw new Error("useQuoteCart must be used inside <QuoteCartProvider>");
  return ctx;
}

/** Floating pill that appears once the visitor has products in their quote list. */
export function FloatingQuoteButton() {
  const { items } = useQuoteCart();
  if (items.length === 0) return null;
  return (
    <Link
      href="/quote"
      className="floating-action fixed left-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-navy-900 py-3.5 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-navy-900/30 transition hover:bg-navy-800 sm:left-5 sm:pl-5 sm:pr-6"
    >
      <span
        aria-hidden="true"
        className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1.5 text-xs font-bold"
      >
        {items.length}
      </span>
      <span className="sr-only">
        {items.length} product{items.length === 1 ? "" : "s"} in quote list.
      </span>
      <FileText className="h-4 w-4" aria-hidden="true" />
      <span className="sm:hidden">Quote list</span>
      <span className="hidden sm:inline">Request quotation</span>
    </Link>
  );
}
