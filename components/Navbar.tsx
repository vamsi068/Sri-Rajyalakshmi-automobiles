"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-orange-500/80 bg-[#161c28] shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
      {/* High-contrast Top Utility Strip */}
      <div className="hidden bg-gradient-to-r from-[#c2410c] via-[#ea580c] to-[#c2410c] text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs font-medium">
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/95 transition-opacity hover:opacity-80"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-200" />
              <span>{SITE_CONFIG.shortAddress}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-opacity hover:opacity-85"
            >
              <Phone className="h-3.5 w-3.5 text-amber-200" />
              {SITE_CONFIG.phone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <Clock className="h-3.5 w-3.5 text-amber-200" />
              {SITE_CONFIG.hoursShort}
            </span>
          </div>
        </div>
      </div>

      {/* Main Steel-Slate Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <BrandLogo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-orange-500/15 text-orange-400"
                    : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-orange-500" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden items-center gap-2 rounded-lg border border-slate-600/60 bg-[#1e2636] px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-orange-500/60 hover:text-white xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-orange-400" />
            {SITE_CONFIG.phone}
          </a>

          <Link
            href="/booking"
            className="orange-glow-btn hidden items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-all sm:inline-flex"
          >
            Book Service
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-600/60 bg-[#1e2636] text-slate-100 transition-colors hover:border-orange-500/60 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-700/60 bg-[#131924] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-orange-500/20 text-orange-400"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-700/60 pt-4">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="orange-glow-btn inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white"
            >
              Book Workshop Slot
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600/60 bg-[#1c2433] px-4 py-2.5 text-sm font-medium text-slate-100"
            >
              <Phone className="h-4 w-4 text-orange-400" />
              Call {SITE_CONFIG.phone}
            </a>
            <a
              href={SITE_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600/60 bg-[#1c2433] px-4 py-2.5 text-xs font-medium text-slate-200"
            >
              <MapPin className="h-4 w-4 text-orange-400" />
              Directions: {SITE_CONFIG.coordinates}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
