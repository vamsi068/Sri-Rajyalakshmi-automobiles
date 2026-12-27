"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Cog, Expand, X } from "lucide-react";
import type { GalleryItemRecord } from "@/lib/supabase/types";

export function GalleryGrid({ items }: { items: GalleryItemRecord[] }) {
  const categories = [
    "All",
    ...Array.from(new Set(items.map((item) => item.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItemRecord | null>(
    null
  );

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "orange-glow-btn text-white"
                  : "border border-white/10 bg-[#13161d] text-zinc-300 hover:border-orange-500/40 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#13161d] transition-all duration-200 hover:border-orange-500/45"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(item)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 text-left focus:outline-none"
            >
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13161d] via-transparent to-black/25" />
              {item.badge && (
                <span className="absolute left-3.5 top-3.5 rounded-md border border-orange-500/35 bg-[#0c0e13]/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-orange-400 uppercase backdrop-blur-sm">
                  {item.badge}
                </span>
              )}
              <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/70 text-zinc-200 opacity-85 transition-all group-hover:border-orange-500/50 group-hover:text-orange-400">
                <Expand className="h-4 w-4" />
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wider text-orange-400 uppercase">
                  {item.category}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {item.description}
              </p>

              {item.machine_spec && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0d0f14] px-3 py-2 text-[11px] text-zinc-300">
                  <Cog className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span>{item.machine_spec}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#12141a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-orange-500 hover:text-orange-400"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-zinc-950">
              <Image
                src={selectedItem.image_url}
                alt={selectedItem.title}
                fill
                className="object-cover"
                sizes="768px"
              />
            </div>

            <div className="p-6">
              <p className="text-xs font-bold tracking-wider text-orange-400 uppercase">
                {selectedItem.category}
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-white">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                {selectedItem.description}
              </p>
              {selectedItem.machine_spec && (
                <p className="mt-3 text-xs font-medium text-zinc-400">
                  Spec: {selectedItem.machine_spec}
                </p>
              )}
              <div className="mt-5 flex justify-end">
                <Link
                  href="/booking"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
                >
                  Book This Service
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
