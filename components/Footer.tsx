import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  Code2,
  Cog,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "1-Year Workmanship Warranty",
    subtitle: "On all machined engine parts",
  },
  {
    icon: Cog,
    title: "OEM Tolerance Accuracy",
    subtitle: "Micrometer measured & certified",
  },
  {
    icon: Wrench,
    title: "Experienced Machinists",
    subtitle: "25+ years hands-on expertise",
  },
  {
    icon: Truck,
    title: "Fast Turnaround",
    subtitle: "Most jobs completed in 2–4 days",
  },
];

const SERVICE_LINKS = [
  { label: "Engine Reboring", href: "/services#engine-reboring" },
  { label: "Crank Shaft Grinding", href: "/services#crankshaft-grinding" },
  { label: "Crank Polish", href: "/services#crank-polish" },
  { label: "Crack Checking", href: "/services#crack-checking" },
  { label: "Welding & Fabrication", href: "/services#welding-fabrication" },
  { label: "Cylinder Head Overhaul", href: "/services#cylinder-head-overhaul" },
];

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Workshop Gallery", href: "/gallery" },
  { label: "Book Workshop Slot", href: "/booking" },
  { label: "Contact Workshop", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-orange-500/80 bg-[#151c28] shadow-[0_-12px_32px_rgba(0,0,0,0.5)]">
      {/* Elevated Steel-Slate Trust Strip */}
      <div className="border-b border-slate-700/70 bg-[#1d2636]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-orange-500/40 bg-orange-500/15 text-orange-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-300">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main 4-Column Footer Body */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-12">
        {/* Column 1: Brand & Quick Call */}
        <div className="lg:col-span-4">
          <BrandLogo compact />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
            Precision engine reboring, crankshaft grinding, micro-polishing,
            magnetic crack checking, and industrial TIG/MIG welding for cars,
            SUVs, and heavy commercial engines.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="orange-glow-btn inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONFIG.phone}
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600/70 bg-[#1f293a] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-orange-500/60 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-orange-400" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Column 2: Machine Shop Services */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
            Machine Shop Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {SERVICE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-400"
                >
                  <ArrowRight className="h-3 w-3 text-orange-400" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Quick Navigation */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {QUICK_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-orange-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Exact GPS Location & Workshop Timings */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
            Workshop Location
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <div>
                <p className="text-xs text-slate-400">Mobile / WhatsApp</p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-orange-400"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <div>
                <p className="font-medium text-slate-100">
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                </p>
                <p className="mt-0.5 font-mono text-xs text-orange-300">
                  {SITE_CONFIG.coordinates}
                </p>
                <a
                  href={SITE_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
              <div className="text-xs leading-relaxed">
                <p className="text-slate-200">{SITE_CONFIG.hoursWeekday}</p>
                <p className="text-slate-200">{SITE_CONFIG.hoursSaturday}</p>
                <p className="font-semibold text-orange-400">
                  {SITE_CONFIG.hoursSunday}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Developer Credit Bar */}
      <div className="border-t border-orange-500/35 bg-[#0e131d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-300 sm:flex-row sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:justify-start sm:text-left">
            <Award className="h-4 w-4 text-orange-400" />
            <span>
              © 2026{" "}
              <strong className="font-semibold text-white">
                {SITE_CONFIG.brandName}
              </strong>
              . All rights reserved.
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-[#1a2232] px-4 py-1.5 text-xs text-slate-200">
            <Code2 className="h-3.5 w-3.5 text-orange-400" />
            <span>
              Developed by{" "}
              <strong className="font-bold text-orange-400">
                {SITE_CONFIG.developerName}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
