import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Workshop",
  description:
    "Visit or contact Sri Rajyalakshmi Automobiles for precision engine machining, crankshaft grinding, and engine rebuild consultations.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#0a0b0e]">
      <section className="border-b border-white/[0.08] bg-[#08090c]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-12 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
              <span className="h-[2px] w-6 bg-orange-500" />
              GET IN TOUCH
            </div>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Contact <span className="text-orange-500">Our Workshop</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Speak directly with our senior engine machinists or drop by our
              Autonagar workshop for an immediate engine block inspection.
            </p>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="font-semibold text-orange-400">Contact</span>
          </nav>
        </div>
      </section>

      <section className="industrial-grid mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.09] bg-[#12141a] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/15 text-orange-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                    Direct Workshop Line
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1 block text-lg font-bold text-white transition-colors hover:text-orange-400"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-orange-400 transition-colors hover:text-orange-300"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Chat on WhatsApp ({SITE_CONFIG.phoneRaw})
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#12141a] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/15 text-orange-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                    Workshop Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-300">
                    {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                  </p>
                  <p className="mt-1 font-mono text-xs text-orange-300">
                    GPS: {SITE_CONFIG.coordinates}
                  </p>
                  <a
                    href={SITE_CONFIG.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
                  >
                    Get Google Maps Directions
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#12141a] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/15 text-orange-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                    Working Hours
                  </p>
                  <p className="mt-1 text-sm text-zinc-200">
                    {SITE_CONFIG.hoursWeekday}
                  </p>
                  <p className="text-sm text-zinc-300">
                    {SITE_CONFIG.hoursSaturday}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-orange-400">
                    {SITE_CONFIG.hoursSunday}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/15 via-[#12141a] to-[#12141a] p-6">
              <p className="text-xs font-bold tracking-wider text-orange-400 uppercase">
                Need Priority Machining?
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-white">
                Reserve Your Bay Online
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                Book a dedicated workshop slot so our machinists hold your
                boring bar or grinder time and quote your job immediately.
              </p>
              <Link
                href="/booking"
                className="orange-glow-btn mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
              >
                Book Workshop Slot
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* Exact Location Map Embed */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#12141a]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-orange-500" />
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Workshop Exact Location
                </h2>
                <p className="font-mono text-xs text-orange-300">
                  {SITE_CONFIG.coordinates}
                </p>
              </div>
            </div>
            <a
              href={SITE_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="orange-glow-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative h-80 w-full bg-[#0e1118] sm:h-96">
            <iframe
              title="Sri Rajyalakshmi Automobiles Exact Location Map"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
