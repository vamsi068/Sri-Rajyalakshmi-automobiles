"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ContactMessageInsert } from "@/lib/supabase/types";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (fullName.length < 2) {
    return { status: "error", message: "Please enter your full name." };
  }
  if (phone.length < 7) {
    return { status: "error", message: "Please enter a valid phone number." };
  }
  if (subject.length < 2) {
    return { status: "error", message: "Please enter a subject." };
  }
  if (message.length < 5) {
    return {
      status: "error",
      message: "Please describe your engine work or question.",
    };
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return {
      status: "error",
      message: "Supabase credentials are not configured in .env.local.",
    };
  }

  const payload: ContactMessageInsert = {
    full_name: fullName,
    phone,
    email,
    subject,
    message,
    status: "unread",
  };

  const { error } = await supabase.from("contact_messages").insert(payload);

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") {
      return {
        status: "error",
        message:
          "Database table `public.contact_messages` is not created yet. Run `supabase/schema.sql` in your Supabase Dashboard SQL Editor.",
      };
    }

    return {
      status: "error",
      message: `Could not send message: ${error.message}`,
    };
  }

  return {
    status: "success",
    message:
      "Thank you! Your inquiry has been saved to our workshop desk. We will call you back shortly.",
  };
}
