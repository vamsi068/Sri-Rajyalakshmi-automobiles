import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 focus:outline-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-gradient-to-br from-orange-500/20 via-[#171a22] to-[#0f1116] shadow-[0_0_24px_rgba(249,115,22,0.18)] transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 48 48"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer precision gear ring */}
          <path
            d="M24 5L27 9.5L32.5 8.5L33.8 14L39 15.5L38 21L42 24.5L38.5 29L39.5 34.5L34 36L32.5 41L27 39.8L24 44L20.5 39.8L15 41L13.5 36L8.2 34.5L9.2 29L5.5 24.5L9.5 21L8.5 15.5L13.8 14L15 8.5L20.5 9.5L24 5Z"
            stroke="#F97316"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24.5"
            r="10.5"
            fill="#12141A"
            stroke="#FB923C"
            strokeWidth="1.8"
          />
          {/* Machined wrench / piston emblem */}
          <path
            d="M20 20.5L28 28.5M28.5 19.5C27 18 24.7 18.2 23.6 19.8L19.5 23.9C18.7 24.7 18.7 26 19.5 26.8L21.2 28.5C22 29.3 23.3 29.3 24.1 28.5L28.2 24.4C29.8 23.3 30 21 28.5 19.5Z"
            stroke="#F8FAFC"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24.5" r="2.2" fill="#F97316" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-wider text-white uppercase">
          {SITE_CONFIG.brandShort}
        </span>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="text-[11px] font-bold tracking-[0.24em] text-orange-400 uppercase">
            {SITE_CONFIG.brandSub}
          </span>
          {!compact && (
            <span className="hidden sm:inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold tracking-[0.12em] text-[#0a0b0e] uppercase shadow-sm">
              {SITE_CONFIG.established}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
