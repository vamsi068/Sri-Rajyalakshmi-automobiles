"use client";

import { useActionState, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import {
  submitContactAction,
  type ContactActionState,
} from "@/app/actions/contact";

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const [formKey, setFormKey] = useState(0);

  return (
    <ContactFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />
  );
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-500/35 bg-[#12151c] p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="font-display mt-4 text-3xl font-bold text-white">
          Message Received
        </h2>
        <p className="mt-2 text-sm text-zinc-300">{state.message}</p>
        <button
          type="button"
          onClick={onReset}
          className="orange-glow-btn mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
        >
          Send Another Inquiry
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#12141a] p-6 sm:p-8">
      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">
        <span className="h-[2px] w-6 bg-orange-500" />
        DIRECT MESSAGE
      </div>
      <h2 className="font-display mt-2 text-3xl font-extrabold text-white">
        Send Us an <span className="text-orange-500">Inquiry</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        Have a custom machining job, commercial fleet requirement, or engine
        specification question? Write directly to our workshop desk.
      </p>

      {state.status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{state.message}</span>
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contactName"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Full Name <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="contactName"
                name="fullName"
                type="text"
                required
                minLength={2}
                placeholder="Your full name"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contactPhone"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Phone Number <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="contactPhone"
                name="phone"
                type="tel"
                required
                minLength={7}
                placeholder="+91 93921 21391"
                className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="contactSubject"
            className="mb-1.5 block text-xs font-semibold text-zinc-300"
          >
            Subject <span className="text-orange-500">*</span>
          </label>
          <input
            id="contactSubject"
            name="subject"
            type="text"
            required
            minLength={2}
            placeholder="e.g. Heavy Truck Block Reboring"
            className="w-full rounded-lg border border-white/10 bg-[#181b23] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contactMessage"
            className="mb-1.5 block text-xs font-semibold text-zinc-300"
          >
            Message <span className="text-orange-500">*</span>
          </label>
          <div className="relative">
            <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
            <textarea
              id="contactMessage"
              name="message"
              required
              minLength={5}
              rows={4}
              placeholder="Tell us about your engine model, required machining work, or preferred visit time..."
              className="w-full rounded-lg border border-white/10 bg-[#181b23] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="orange-glow-btn inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-extrabold tracking-wider text-white uppercase disabled:opacity-65"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Message
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
