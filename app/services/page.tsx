import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Cog,
  Flame,
  Magnet,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { formatINR, getServices } from "@/lib/data/workshop";

export const metadata: Metadata = {
  title: "Precision Engine Machine Services",
  description:
    "Engine reboring, crankshaft grinding, micro-finish crank polishing, magnetic particle crack checking, and MIG/TIG welding at Sri Rajyalakshmi Automobiles.",
};

export default async function ServicesPage() {
  const { services } = await getServices();

  const topRowServices = services.slice(0, 3);
  const wideRowServices = services.slice(3, 5);
  const extraServices = services.slice(5);

  return (
    <div className="flex flex-col bg-[#0c0d10]">
      {/* SERVICES HERO BANNER — Matching Reference Image 1 */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090c]">
        {/* Decorative right orange angled industrial accent */}
        <div
          className="pointer-events-none absolute -right-24 top-0 h-full w-80 -skew-x-12 bg-gradient-to-b from-orange-600/80 via-orange-600/50 to-orange-950/20 opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-12 hidden w-[440px] opacity-20 lg:block"
          aria-hidden="true"
        >
          <Image
            src="/images/workshop-hero.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="440px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/50 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
                <span className="h-[2px] w-6 bg-orange-500" />
                OUR SERVICES
              </div>
              <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Precision Engine{" "}
                <span className="text-orange-500">Machine Services</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Expert machining, grinding and repair for cars, trucks &amp;
                performance engines at Sri Rajyalakshmi Automobiles. Accurate
                work. Fast turnaround. Guaranteed quality.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-zinc-300 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-orange-500" />
                  OEM Spec Accuracy
                </span>
                <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
                <span className="inline-flex items-center gap-2">
                  <Cog className="h-4 w-4 text-orange-500" />
                  Modern CNC Equipment
                </span>
                <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-500" />
                  Same-Week Turnaround
                </span>
              </div>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
              <span className="font-semibold text-orange-400">Services</span>
            </nav>
          </div>
        </div>
      </section>

      {/* WHAT WE DO BEST — Exact 3 + 2 Flagship Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] pb-5 md:flex-row md:items-center">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What We Do <span className="text-orange-500">Best</span>
            </h2>
            <p className="text-xs text-zinc-400 sm:text-sm">
              All services include inspection, cleaning &amp; precision
              finishing. No hidden charges.
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex items-center gap-1 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
          >
            Request Custom Quote
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Row 1: Cards 01, 02, 03 */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topRowServices.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#13161d] transition-all duration-200 hover:border-orange-500/45 hover:shadow-[0_18px_40px_-15px_rgba(249,115,22,0.22)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                <Image
                  src={service.image_url}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13161d] via-transparent to-black/30" />
                <span className="absolute left-3.5 top-3.5 inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-orange-500/40 bg-[#0d0f14]/90 px-2 font-display text-sm font-bold tracking-wider text-orange-400 backdrop-blur-sm">
                  {service.code}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-0.5 text-xs font-medium text-zinc-400">
                  {service.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2 border-b border-white/[0.07] pb-5">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      Starting from
                    </p>
                    <p className="mt-0.5 text-2xl font-extrabold text-white">
                      {formatINR(service.starting_price)}
                      <span className="ml-1 text-xs font-normal text-zinc-400">
                        / {service.price_unit}
                      </span>
                    </p>
                  </div>

                  <Link
                    href={`/booking?service=${encodeURIComponent(service.slug)}`}
                    className="orange-glow-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-all"
                  >
                    Book Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: Wide Cards 04 & 05 matching Reference Image 1 */}
        {wideRowServices.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {wideRowServices.map((service) => {
              const BadgeIcon =
                service.slug === "crack-checking" ? Magnet : Flame;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#13161d] transition-all duration-200 hover:border-orange-500/45 hover:shadow-[0_18px_40px_-15px_rgba(249,115,22,0.22)]"
                >
                  <div className="relative aspect-[16/7] w-full overflow-hidden bg-zinc-900">
                    <Image
                      src={service.image_url}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 580px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#13161d] via-transparent to-black/30" />
                    <span className="absolute left-4 top-4 inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-orange-500/40 bg-[#0d0f14]/90 px-2 font-display text-sm font-bold tracking-wider text-orange-400 backdrop-blur-sm">
                      {service.code}
                    </span>
                    {service.badge && (
                      <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0d0f14]/90 px-3 py-1 text-[11px] font-bold tracking-wider text-zinc-100 uppercase backdrop-blur-sm">
                        <BadgeIcon className="h-3.5 w-3.5 text-orange-400" />
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-400">
                      {service.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {service.description}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-2 border-b border-white/[0.07] pb-5 sm:grid-cols-2">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-zinc-300"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          Starting from
                        </p>
                        <p className="mt-0.5 text-2xl font-extrabold text-white">
                          {formatINR(service.starting_price)}
                          <span className="ml-1 text-xs font-normal text-zinc-400">
                            / {service.price_unit}
                          </span>
                        </p>
                      </div>

                      <Link
                        href={`/booking?service=${encodeURIComponent(service.slug)}`}
                        className="orange-glow-btn inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-xs font-bold text-white transition-all"
                      >
                        Book Now
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Row 3: Additional Specialized Overhaul Cards (e.g. 06 Cylinder Head Overhaul) */}
        {extraServices.length > 0 && (
          <div className="mt-6 space-y-6">
            {extraServices.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#13161d] lg:grid-cols-12"
              >
                <div className="relative min-h-[220px] bg-zinc-900 lg:col-span-5">
                  <Image
                    src={service.image_url}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#13161d]/70" />
                  <span className="absolute left-4 top-4 inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-orange-500/40 bg-[#0d0f14]/90 px-2 font-display text-sm font-bold tracking-wider text-orange-400">
                    {service.code}
                  </span>
                  {service.badge && (
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0d0f14]/90 px-3 py-1 text-[11px] font-bold tracking-wider text-zinc-100 uppercase">
                      <Wrench className="h-3.5 w-3.5 text-orange-400" />
                      {service.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-orange-400">
                      {service.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {service.description}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-zinc-300"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        Starting from
                      </p>
                      <p className="mt-0.5 text-2xl font-extrabold text-white">
                        {formatINR(service.starting_price)}
                        <span className="ml-1 text-xs font-normal text-zinc-400">
                          / {service.price_unit}
                        </span>
                      </p>
                    </div>
                    <Link
                      href={`/booking?service=${encodeURIComponent(service.slug)}`}
                      className="orange-glow-btn inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-white"
                    >
                      Book Now
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
