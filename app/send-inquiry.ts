"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "./contact-email";
import { EMAIL_LOGO_PNG_BASE64 } from "./email-logo";
import { allowSend } from "./send-limit";
import { inquiryEmail, LOGO_CID } from "./inquiry-email";

const LIMITS = { name: 120, business: 120, kind: 40, kindOther: 80, task: 2000, email: 200, phone: 40 };
type Field = keyof typeof LIMITS;

export type InquiryResult = { ok: true } | { ok: false; error: string };

// Public endpoint: anyone can POST here, so every field is checked and trimmed on the server.
export async function sendInquiry(form: FormData): Promise<InquiryResult> {
  // Hidden "website" field: people never see it, bots fill it in. Pretend it worked.
  if (String(form.get("website") ?? "")) return { ok: true };

  const v = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    v[key] = String(form.get(key) ?? "").trim().slice(0, LIMITS[key]);
  }
  if (!v.name || !v.business || !(v.email || v.phone)) {
    return { ok: false, error: "Please fill in your name, your business name, and an email or phone number." };
  }
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
    return { ok: false, error: "That email address doesn’t look right." };
  }
  if (v.phone && v.phone.replace(/\D/g, "").length < 7) {
    return { ok: false, error: "That phone number doesn’t look right." };
  }

  // Vercel sets this header itself, so visitors can't fake it there.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowSend(ip, Date.now())) {
    return { ok: false, error: "That’s a lot of messages in a short time." };
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("sendInquiry: RESEND_API_KEY is not set");
    return { ok: false, error: "The form isn’t working right now." };
  }

  const kind = v.kind === "Other" && v.kindOther ? `Other: ${v.kindOther}` : v.kind || "Not given";
  const { html, text } = inquiryEmail({ name: v.name, business: v.business, kind, task: v.task, email: v.email, phone: v.phone });
  const { error } = await new Resend(key).emails.send({
    // shortcut: Resend's test sender only delivers to the Resend account's own address.
    // Verify a domain in Resend and send from it if the inbox ever changes.
    from: "Wisdom Builds website <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    replyTo: v.email || undefined,
    subject: `New inquiry: ${v.name}, ${v.business}`.replace(/\s+/g, " "),
    html,
    text,
    attachments: [{ filename: "wisdom-builds-logo.png", content: EMAIL_LOGO_PNG_BASE64, contentId: LOGO_CID }],
  });

  if (error) {
    console.error("sendInquiry: Resend error", error);
    return { ok: false, error: "Your message didn’t go through." };
  }
  return { ok: true };
}
