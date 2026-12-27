"use client";

import { useActionState, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Cog,
  Gauge,
  Hash,
  Loader2,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  submitBookingAction,
  type BookingActionState,
} from "@/app/actions/bookings";
import { formatINR } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/site-config";
import type { ServiceRecord } from "@/lib/supabase/types";

const INITIAL_STATE: BookingActionState = {
  status: "idle",
  message: "",
};

type BookingFormProps = {
  services: ServiceRecord[];
  defaultServiceSlug?: string;
};

export function BookingForm({
  services,
  defaultServiceSlug,
}: BookingFormProps) {
  const [formKey, setFormKey] = useState(0);

  return (
    <BookingFormInner
      key={formKey}
      services={services}
      defaultServiceSlug={defaultServiceSlug}
      onReset={() => setFormKey((k) => k + 1)}
    />
  );
}

function BookingFormInner({
  services,
  defaultServiceSlug,
  onReset,
}: BookingFormProps & { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(
    submitBookingAction,
    INITIAL_STATE
  );

  const initialService =
    services.find((s) => s.slug === defaultServiceSlug) ??
    services.find((s) => s.slug === "crankshaft-grinding") ??
    services[0];

  const [selectedSlug, setSelectedSlug] = useState(
    initialService?.slug ?? "crankshaft-grinding"
  );

  const selectedService =
    services.find((s) => s.slug === selectedSlug) ?? initialService;

  const todayISO = new Date().toISOString().split("T")[0];

  if (state.status === "success" && state.bookingRef && state.summary) {
    const whatsappText = encodeURIComponent(
      `Hello Sri Rajyalakshmi Automobiles! I booked a workshop slot.\nRef: ${state.bookingRef}\nName: ${state.summary.fullName}\nVehicle: ${state.summary.vehicle}\nService: ${state.summary.serviceTitle}\nDate: ${state.summary.preferredDate} (${state.summary.preferredTime})`
    );

    return (
      <div className="rounded-2xl border border-emerald-500/35 bg-[#12151c] p-7 shadow-2xl sm:p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
          BOOKING SAVED TO SUPABASE
        </p>
        <h2 className="font-display mt-1 text-3xl font-extrabold uppercase text-white">
          Workshop Slot Requested
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {state.message}
        </p>

        <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0c0e13] p-5">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <span className="text-xs font-medium text-zinc-400">
              Booking Reference
            </span>
            <span className="font-mono text-sm font-bold text-orange-400">
              {state.bookingRef}
            </span>
          </div>
          <dl className="mt-3 space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Customer</dt>
              <dd className="font-semibold text-white">
                {state.summary.fullName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Vehicle</dt>
              <dd className="font-semibold text-white">
                {state.summary.vehicle}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Service</dt>
              <dd className="font-semibold text-orange-400">
                {state.summary.serviceTitle}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Preferred Slot</dt>
              <dd className="font-semibold text-white">
                {state.summary.preferredDate} • {state.summary.preferredTime}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`${SITE_CONFIG.whatsappHref}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-glow-btn inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white"
          >
            Share via WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#171b24] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-orange-500/40 hover:text-white"
          >
            Book Another Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#12141a] p-6 shadow-2xl sm:p-8">
      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
        <span className="h-[2px] w-6 bg-orange-500" />
        BOOK YOUR SERVICE
      </div>

      <h1 className="font-display mt-2.5 text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl">
        Book Your
        <span className="block text-orange-500">Workshop Slot</span>
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
        Fill in your details and we&apos;ll confirm your engine service
        appointment within 30 minutes.
      </p>

      {state.status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs leading-relaxed text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{state.message}</span>
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4">
        <input
          type="hidden"
          name="serviceTitle"
          value={selectedService?.title ?? "Crank Shaft Grinding"}
        />

        {/* Row 1: Full Name + Phone Number */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Full Name <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                minLength={2}
                placeholder="e.g. Rajesh Kumar"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Phone Number <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                minLength={7}
                placeholder="+91 93921 21391"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Vehicle + Engine Type */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vehicle"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Vehicle / Engine <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Car className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="vehicle"
                name="vehicle"
                type="text"
                required
                minLength={2}
                placeholder="e.g. Toyota Innova 2.5D"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="engineType"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Engine Type <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Gauge className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <select
                id="engineType"
                name="engineType"
                defaultValue="Diesel"
                className="w-full appearance-none rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-8 text-sm text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              >
                {SITE_CONFIG.engineTypes.map((type) => (
                  <option key={type} value={type} className="bg-[#14171f]">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 3: Select Service */}
        <div>
          <label
            htmlFor="serviceSlug"
            className="mb-1.5 block text-xs font-semibold text-zinc-300"
          >
            Select Service <span className="text-orange-500">*</span>
          </label>
          <div className="relative">
            <Cog className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />
            <select
              id="serviceSlug"
              name="serviceSlug"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full appearance-none rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-8 text-sm text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
            >
              {services.map((service) => (
                <option
                  key={service.slug}
                  value={service.slug}
                  className="bg-[#14171f]"
                >
                  {service.title} — Starting {formatINR(service.starting_price)} /{" "}
                  {service.price_unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 4: Preferred Date + Preferred Time */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferredDate"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Preferred Date <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                required
                min={todayISO}
                defaultValue={todayISO}
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3 text-sm text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Preferred Time
            </label>
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <select
                id="preferredTime"
                name="preferredTime"
                defaultValue={SITE_CONFIG.timeSlots[0]}
                className="w-full appearance-none rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-8 text-sm text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              >
                {SITE_CONFIG.timeSlots.map((slot) => (
                  <option key={slot} value={slot} className="bg-[#14171f]">
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 5: Vehicle Registration + Notes */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vehicleRegistration"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Vehicle Registration (Optional)
            </label>
            <div className="relative">
              <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="vehicleRegistration"
                name="vehicleRegistration"
                type="text"
                placeholder="e.g. AP 16 AB 1234"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm uppercase text-white placeholder:normal-case placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Notes / Oversize Spec (Optional)
            </label>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="notes"
                name="notes"
                type="text"
                placeholder="e.g. 0.50mm oversize pistons"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/60"
              />
            </div>
          </div>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={isPending}
          className="orange-glow-btn mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-extrabold tracking-wider text-white uppercase transition-all disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting to Workshop...
            </>
          ) : (
            <>
              GET QUOTE &amp; BOOK SLOT
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-1 text-center text-[11px] text-zinc-400">
          <ShieldCheck className="h-3.5 w-3.5 text-orange-400" />
          <span>100% Free Quote</span>
          <span>•</span>
          <span>No Advance Payment</span>
          <span>•</span>
          <span>Response within 30 mins</span>
        </p>
      </form>
    </div>
  );
}
