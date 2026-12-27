"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Award,
  Clock,
  Cog,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import type { GalleryItemRecord } from "@/lib/supabase/types";

export function WorkshopShowcase({ items }: { items: GalleryItemRecord[] }) {
  const featured = items.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = featured[activeIndex] ?? featured[0];

  return (
    <div className="flex flex-col gap-5">
      {/* Live Workshop Interactive Card — Matching Reference Image 2 */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#12141a]">
        <div className="relative aspect-[16/10] w-full bg-zinc-900">
          {current && (
            <Image
              src={current.image_url}
              alt={current.title}
              fill
              priority
              className="object-cover transition-all duration-500"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d11] via-[#0b0d11]/35 to-black/25" />

          {/* ISO 9001:2015 Badge */}
          <div className="absolute right-4 top-4 flex items-center gap-2.5 rounded-xl border border-orange-500/35 bg-[#0c0e13]/90 px-3.5 py-2 backdrop-blur-md">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-500/60 bg-orange-500/15 text-orange-400">
              <Award className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-white">ISO 9001:2015</p>
              <p className="text-[10px] tracking-wider text-zinc-400 uppercase">
                Certified Machine Shop
              </p>
            </div>
          </div>

          {/* Bottom Content + Thumbnail Switcher */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-6">
            <div className="max-w-md">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-500/35 bg-orange-500/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-orange-300 uppercase backdrop-blur-sm">
                <Cog className="h-3 w-3 animate-[spin_8s_linear_infinite]" />
                {current?.badge ?? "LIVE FROM OUR WORKSHOP"}
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {current?.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {current?.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {featured.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-14 w-20 overflow-hidden rounded-lg border-2 transition-all sm:h-16 sm:w-24 ${
                      active
                        ? "border-orange-500 shadow-[0_0_16px_rgba(249,115,22,0.5)] scale-[1.03]"
                        : "border-white/15 opacity-75 hover:opacity-100"
                    }`}
                    aria-label={`View ${item.title}`}
                  >
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Contact / Address / Workshop Timing Card */}
      <div className="grid grid-cols-1 divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#12141a] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex items-start gap-3 p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <Phone className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
              Contact
            </p>
            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-1 block text-sm font-bold text-white transition-colors hover:text-orange-400"
            >
              {SITE_CONFIG.phone}
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 block text-xs text-orange-400 transition-colors hover:text-orange-300"
            >
              WhatsApp Available
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3 p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <MapPin className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
              Exact Location
            </p>
            <p className="mt-1 text-xs font-semibold text-zinc-100">
              {SITE_CONFIG.addressLine1}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-orange-300">
              {SITE_CONFIG.coordinates}
            </p>
            <a
              href={SITE_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[11px] font-semibold text-orange-400 hover:text-orange-300"
            >
              View on Google Maps →
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3 p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
              Workshop Timing
            </p>
            <p className="mt-1 text-xs text-zinc-200">
              {SITE_CONFIG.hoursWeekday}
            </p>
            <p className="text-xs text-zinc-300">{SITE_CONFIG.hoursSaturday}</p>
            <p className="mt-0.5 text-xs font-semibold text-orange-400">
              {SITE_CONFIG.hoursSunday}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom 4-Metric Trust Strip */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.08] bg-[#101218] p-4 sm:grid-cols-4">
        <div className="flex items-center gap-2.5 text-xs text-zinc-300">
          <Cog className="h-4 w-4 shrink-0 text-orange-500" />
          <span className="font-medium">25+ Years Experience</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-zinc-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-orange-500" />
          <span className="font-medium">OEM Spec Accuracy</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-zinc-300">
          <Wrench className="h-4 w-4 shrink-0 text-orange-500" />
          <span className="font-medium">Same-Day Inspection</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-zinc-300">
          <Star className="h-4 w-4 shrink-0 fill-orange-500 text-orange-500" />
          <div>
            <span className="font-bold text-white">5.0</span>{" "}
            <span className="text-zinc-400">2,400+ Drivers</span>
          </div>
        </div>
      </div>
    </div>
  );
}
