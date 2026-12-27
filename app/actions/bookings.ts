"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { BookingInsert } from "@/lib/supabase/types";
import { DEFAULT_SERVICES } from "@/lib/data/workshop";

export type BookingActionState = {
  status: "idle" | "success" | "error";
  message: string;
  bookingRef?: string;
  summary?: {
    fullName: string;
    serviceTitle: string;
    preferredDate: string;
    preferredTime: string;
    vehicle: string;
  };
};

function generateBookingRef(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SRA-${y}${m}${d}-${rand}`;
}

export async function submitBookingAction(
  _prevState: BookingActionState,
  formData: FormData
): Promise<BookingActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const vehicle = String(formData.get("vehicle") ?? "").trim();
  const engineType = String(formData.get("engineType") ?? "Petrol").trim();
  const serviceSlug = String(formData.get("serviceSlug") ?? "").trim();
  const serviceTitleRaw = String(formData.get("serviceTitle") ?? "").trim();
  const preferredDate = String(formData.get("preferredDate") ?? "").trim();
  const preferredTime = String(
    formData.get("preferredTime") ?? "08:30 AM - 10:30 AM"
  ).trim();
  const vehicleRegistration =
    String(formData.get("vehicleRegistration") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;

  if (fullName.length < 2) {
    return {
      status: "error",
      message: "Please enter your full name (at least 2 characters).",
    };
  }
  if (phone.length < 7) {
    return {
      status: "error",
      message: "Please enter a valid phone number so we can confirm your slot.",
    };
  }
  if (vehicle.length < 2) {
    return {
      status: "error",
      message: "Please specify your vehicle make, model, or engine.",
    };
  }
  if (!preferredDate) {
    return {
      status: "error",
      message: "Please choose your preferred workshop date.",
    };
  }

  const matchedService = DEFAULT_SERVICES.find((s) => s.slug === serviceSlug);
  const serviceTitle =
    serviceTitleRaw || matchedService?.title || "Crank Shaft Grinding";

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return {
      status: "error",
      message:
        "Supabase credentials are not configured in .env.local. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    };
  }

  const bookingRef = generateBookingRef();
  const payload: BookingInsert = {
    booking_ref: bookingRef,
    full_name: fullName,
    phone,
    vehicle,
    engine_type: engineType,
    service_slug: serviceSlug || "crankshaft-grinding",
    service_title: serviceTitle,
    preferred_date: preferredDate,
    preferred_time: preferredTime,
    vehicle_registration: vehicleRegistration,
    notes,
    status: "pending",
  };

  const { error } = await supabase.from("bookings").insert(payload);

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") {
      return {
        status: "error",
        message:
          "Database table `public.bookings` is not created yet. Run `supabase/schema.sql` in your Supabase Dashboard SQL Editor to activate live bookings.",
      };
    }

    return {
      status: "error",
      message: `Unable to save booking right now: ${error.message}`,
    };
  }

  return {
    status: "success",
    message:
      "Your workshop slot request has been logged! Our head machinist will confirm within 30 minutes.",
    bookingRef,
    summary: {
      fullName,
      serviceTitle,
      preferredDate,
      preferredTime,
      vehicle,
    },
  };
}
