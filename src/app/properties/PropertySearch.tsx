"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import clsx from "clsx";
import PropertyCard from "@/components/PropertyCard";
import { markets, properties, propertyTypes } from "@/lib/properties";

const priceSteps = [1000000, 2000000, 3000000, 5000000, 7500000, 10000000, 15000000, 20000000, 25000000];
const fmt = (n: number) => `$${n / 1_000_000}M`;

export default function PropertySearch() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get("q") ?? "";
  const location = params.get("location") ?? "";
  const type = params.get("type") ?? "";
  const minPrice = Number(params.get("minPrice") ?? 0);
  const maxPrice = Number(params.get("maxPrice") ?? 0);
  const beds = Number(params.get("beds") ?? 0);
  const sort = params.get("sort") ?? "featured";

  const [query, setQuery] = useState(q);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (term && ![p.title, p.city, p.state, p.neighborhood, p.type, p.tagline, ...p.highlights].join(" ").toLowerCase().includes(term)) return false;
      if (location && p.market !== location) return false;
      if (type && p.type !== type) return false;
      if (minPrice && p.price < minPrice) return false;
      if (maxPrice && p.price > maxPrice) return false;
      if (beds && p.beds < beds) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "size") sorted.sort((a, b) => b.sqft - a.sqft);
    else if (sort === "newest") sorted.sort((a, b) => b.yearBuilt - a.yearBuilt);
    else sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [q, location, type, minPrice, maxPrice, beds, sort]);

  const activeCount = [location, type, minPrice, maxPrice, beds].filter(Boolean).length + (q ? 1 : 0);

  const selectCls =
    "w-full appearance-none rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm font-semibold outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15";

  const Filters = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Location</span>
        <select value={location} onChange={(e) => update("location", e.target.value)} className={selectCls}>
          <option value="">All markets</option>
          {markets.map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Type</span>
        <select value={type} onChange={(e) => update("type", e.target.value)} className={selectCls}>
          <option value="">Any type</option>
          {propertyTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Min price</span>
        <select value={minPrice || ""} onChange={(e) => update("minPrice", e.target.value)} className={selectCls}>
          <option value="">No min</option>
          {priceSteps.map((p) => <option key={p} value={p}>{fmt(p)}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Max price</span>
        <select value={maxPrice || ""} onChange={(e) => update("maxPrice", e.target.value)} className={selectCls}>
          <option value="">No max</option>
          {priceSteps.map((p) => <option key={p} value={p}>{fmt(p)}</option>)}
        </select>
      </label>
      <div>
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-mist">Bedrooms</span>
        <div className="flex gap-1.5">
          {[0, 3, 4, 5, 6].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => update("beds", b ? String(b) : "")}
              className={clsx(
                "flex-1 rounded-xl border py-3 text-sm font-semibold transition",
                beds === b ? "border-ink bg-ink text-white" : "border-ink/12 bg-white hover:border-gold"
              )}
            >
              {b ? `${b}+` : "Any"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-ivory pb-28 pt-12">
      <div className="container-x">
        {/* Search bar */}
        <div className="relative z-10 -mt-24 rounded-[28px] bg-white p-4 shadow-[0_30px_80px_-30px_rgba(14,26,43,0.35)] md:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update("q", query);
            }}
            className="flex gap-3"
          >
            <label className="flex flex-1 items-center gap-3 rounded-full border border-ink/12 px-5 transition focus-within:border-gold">
              <Search size={18} className="text-mist" />
              <span className="sr-only">Search properties</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, neighborhood or feature, e.g. “pool” or “Malibu”"
                className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-mist/70"
              />
            </label>
            <button type="submit" className="btn-gold hidden sm:inline-flex">Search</button>
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink/12 lg:hidden"
              aria-label="Toggle filters"
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal size={18} />
              {activeCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-gold text-[10px] font-bold">{activeCount}</span>}
            </button>
          </form>
          <div className="mt-5 hidden lg:block">{Filters}</div>
          <AnimatePresence>
            {filtersOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
                <div className="pt-5">{Filters}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results header */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-mist">
            Showing <span className="font-bold text-ink">{results.length}</span> of {properties.length} residences
            {activeCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  router.replace(pathname, { scroll: false });
                }}
                className="ml-4 inline-flex items-center gap-1 font-semibold text-gold-deep hover:underline"
              >
                <X size={14} /> Clear filters
              </button>
            )}
          </p>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-mist">Sort by</span>
            <select value={sort} onChange={(e) => update("sort", e.target.value === "featured" ? "" : e.target.value)} className="rounded-full border border-ink/12 bg-white px-4 py-2.5 font-semibold outline-none focus:border-gold">
              <option value="featured">Featured</option>
              <option value="price-desc">Price: high to low</option>
              <option value="price-asc">Price: low to high</option>
              <option value="size">Largest first</option>
              <option value="newest">Newest build</option>
            </select>
          </label>
        </div>

        {/* Results grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: Math.min(i, 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <PropertyCard property={p} priority={i < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {results.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-6 max-w-xl rounded-[28px] bg-white p-10 text-center">
            <h3 className="font-display text-4xl">Nothing public matches, yet.</h3>
            <p className="mt-4 text-mist">
              Many of our homes are sold privately. Tell us what you&apos;re looking for and we&apos;ll share off-market options that fit.
            </p>
            <Link href="/contact" className="btn-gold mt-8">
              Get off-market matches <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        )}

        {/* Off-market CTA */}
        <div className="mt-24 grid items-center gap-6 rounded-[28px] bg-ink p-8 text-white md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <p className="eyebrow text-gold-soft">Private inventory</p>
            <h3 className="mt-4 font-display text-4xl md:text-5xl">Over a third of our homes sell before they&apos;re listed.</h3>
            <p className="mt-3 max-w-xl text-white/70">Share your wish list and an advisor will send you private previews that match.</p>
          </div>
          <Link href="/contact" className="btn-gold">
            Join the private list <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
