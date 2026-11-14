"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Plus, Search, X } from "lucide-react";
import { productCategories, products } from "@/config/site";
import Icon from "@/components/icon";
import { useQuoteCart } from "@/components/site/quote-cart";
import { card } from "@/components/ui";

export default function ProductsCatalogue() {
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const cart = useQuoteCart();

  const q = query.trim().toLowerCase();
  const visible = products.filter((p) => {
    const matchesCategory = cat === "all" || p.category === cat;
    const haystack = [p.name, p.brands, p.blurb, ...p.specs].join(" ").toLowerCase();
    return matchesCategory && (!q || haystack.includes(q));
  });

  const resetFilters = () => {
    setQuery("");
    setCat("all");
  };

  return (
    <div>
      {/* Search */}
      <div className="relative mx-auto max-w-xl" role="search">
        <label htmlFor="product-search" className="sr-only">
          Search products
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          aria-describedby="product-results-count"
          placeholder="Search products, brands or specs…"
          className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-11 text-sm text-navy-900 shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Category filter */}
      <div
        className="mt-5 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter products by category"
      >
        <button
          type="button"
          onClick={() => setCat("all")}
          aria-pressed={cat === "all"}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            cat === "all"
              ? "bg-navy-900 text-white"
              : "border border-slate-300 text-slate-600 hover:border-brand-500 hover:text-brand-600"
          }`}
        >
          All products
        </button>
        {productCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            aria-pressed={cat === c.id}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              cat === c.id
                ? "bg-navy-900 text-white"
                : "border border-slate-300 text-slate-600 hover:border-brand-500 hover:text-brand-600"
            }`}
          >
            <Icon name={c.icon} className="h-4 w-4" />
            {c.name}
          </button>
        ))}
      </div>

      {/* Result count + quote list shortcut */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id="product-results-count" className="text-sm text-slate-500" role="status" aria-live="polite">
          Showing <span className="font-semibold text-navy-900">{visible.length}</span> of{" "}
          {products.length} products
        </p>
        {cart.items.length > 0 ? (
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-100 sm:self-auto"
          >
            {cart.items.length} in quote list
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>

      {/* Product grid */}
      {visible.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm">
            <Search className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-navy-900">No products match your search</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
            Try a different product name or brand, or clear the filters to browse everything we
            supply.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-600"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const inCart = cart.has(p.id);
            return (
              <article key={p.id} className={`${card} flex h-full flex-col`}>
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    Quote on request
                  </span>
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {p.brands}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-navy-900">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.blurb}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {p.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      {s}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => (inCart ? cart.remove(p.id) : cart.add(p.id))}
                  aria-pressed={inCart}
                  aria-label={`${inCart ? "Added to quote list" : "Add to Quote"} — ${p.name}`}
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    inCart
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-100"
                      : "bg-brand-600 text-white shadow-md shadow-brand-500/25 hover:bg-brand-700"
                  }`}
                >
                  {inCart ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to quote list
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Add to Quote
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
