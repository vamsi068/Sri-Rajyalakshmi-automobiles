import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Flame,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { getServices, formatINR } from "@/lib/data/workshop";
import { SITE_CONFIG } from "@/lib/site-config";

const SERVICE_ICONS: Record<string, typeof Cog> = {
  "engine-reboring": Cog,
  "crankshaft-grinding": Gauge,
  "crank-polish": Sparkles,
  "crack-checking": Search,
  "welding-fabrication": Flame,
  "cylinder-head-overhaul": Wrench,
};

export default async function HomePage() {
  const { services, source } = await getServices();

  return (
    <div className="flex flex-col">
      {/* HERO SECTION — Inspired by Reference Image 3 */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090c]">
        {/* Ambient radial glows */}
        <div
          className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-orange-600/15 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-[58%]"
          aria-hidden="true"
        >
          <Image
            src="/images/workshop-hero.jpg"
            alt="Precision CNC Engine Boring and Crankshaft Grinding at Sri Rajyalakshmi Automobiles"
            fill
            priority
            className="object-cover object-center opacity-45 lg:opacity-90"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/85 to-transparent lg:via-[#08090c]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-[#08090c]/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:pb-16 lg:pt-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
              <span className="h-[2px] w-7 bg-orange-500" />
              {SITE_CONFIG.tagline}
            </div>

            <h1 className="font-display mt-5 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              SRI RAJYALAKSHMI
              <span className="block text-orange-500">AUTOMOBILES</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Expert engine reboring, crankshaft grinding, micro-polishing,
              magnetic crack testing &amp; complete machining for cars, SUVs,
              trucks, and performance engines. Built on accuracy. Driven by
              trust.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/booking"
                className="orange-glow-btn inline-flex items-center gap-2.5 rounded-lg px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-all"
              >
                Book Service
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#12151c]/85 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-orange-500/50 hover:bg-[#191d27]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 text-orange-400" />
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-zinc-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Cog className="h-4 w-4 text-orange-500" />
                OEM Spec Accuracy
              </span>
              <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-orange-500" />
                Quality Inspected
              </span>
              <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4 text-orange-500" />
                Fast Turnaround
              </span>
            </div>
          </div>

          {/* Industrial Stats Bar */}
          <div className="mt-12 grid max-w-3xl grid-cols-2 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.09] bg-[#101218]/90 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {SITE_CONFIG.stats.map((stat) => (
              <div key={stat.label} className="px-5 py-4">
                <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                  <span className="text-orange-500">{stat.accent}</span>
                </p>
                <p className="mt-0.5 text-xs font-medium text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICES STRIP — Matching Reference Image 3 Bottom Row */}
      <section className="industrial-grid relative bg-[#0c0e12] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">
                <span className="h-[2px] w-6 bg-orange-500" />
                WHAT WE DO
              </div>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Our Services
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <p className="text-sm text-zinc-400">
                Complete precision engine machining solutions under one roof.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] ?? Cog;
              return (
                <Link
                  key={service.slug}
                  href={`/booking?service=${encodeURIComponent(service.slug)}`}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#13161d] transition-all duration-200 hover:-translate-y-1 hover:border-orange-500/45 hover:shadow-[0_12px_30px_-10px_rgba(249,115,22,0.25)]"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-zinc-900">
                    <Image
                      src={service.image_url}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 220px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#13161d] via-[#13161d]/25 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 flex h-9 w-9 items-center justify-center rounded-lg border border-orange-500/35 bg-[#101218]/90 text-orange-400 shadow-md">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-orange-400">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {service.short_description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                      <span className="text-xs font-semibold text-zinc-300">
                        From {formatINR(service.starting_price)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-400 group-hover:translate-x-0.5 transition-transform">
                        Book <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US + LIVE WORKSHOP CTA */}
      <section className="border-t border-white/[0.07] bg-[#090a0d] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#13161d] lg:col-span-7">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/workshop-crank.jpg"
                alt="Live Crankshaft Grinding Machine at Sri Rajyalakshmi Automobiles"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d]/90 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-[#0d0f14]/90 px-3 py-1 text-[11px] font-bold tracking-wider text-orange-400 uppercase backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                ISO 9001:2015 Machine Shop Standards
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Crankshaft Grinding &amp; Block Boring Bay
                  </p>
                  <p className="text-xs text-zinc-300 sm:text-sm">
                    Micrometer-certified tolerances for passenger &amp; heavy commercial engines.
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-orange-500/50 hover:text-orange-300"
                >
                  Tour Workshop
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">
              <span className="h-[2px] w-6 bg-orange-500" />
              BOOK YOUR SLOT ONLINE
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              Zero Guesswork.{" "}
              <span className="text-orange-500">Factory Spec Results.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Reserve your engine machining slot directly online. Every booking
              is stored in our live Supabase workshop queue so our machinists
              prepare tooling and call you back within 30 minutes.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-zinc-200">
              {[
                "100% Free inspection quote with transparent pricing",
                "Detailed micrometer bore & journal measurement sheet",
                "Cars, SUVs, tractors, generators & commercial trucks",
                "Same-week turnaround with 1-year workmanship warranty",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/booking"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-white"
              >
                Get Free Quote &amp; Book
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#13161d] px-3 py-1.5 text-[11px] font-medium text-zinc-400">
                <span
                  className={`h-2 w-2 rounded-full ${
                    source === "supabase" ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {source === "supabase"
                  ? "Live Supabase Catalog"
                  : "Supabase Ready (Run schema.sql)"}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
