"use server";

import { Resend } from "resend";
import { CONTACT_EMAIL } from "./contact-email";
import { EMAIL_LOGO_PNG_BASE64 } from "./email-logo";
import { inquiryEmail, LOGO_CID } from "./inquiry-email";

const LIMITS = { business: 120, kind: 40, kindOther: 80, task: 2000, contact: 200 };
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
  if (!v.business || !v.contact) return { ok: false, error: "Please fill in your business name and how to reach you." };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("sendInquiry: RESEND_API_KEY is not set");
    return { ok: false, error: "The form isn’t working right now." };
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.contact);
  const kind = v.kind === "Other" && v.kindOther ? `Other: ${v.kindOther}` : v.kind || "Not given";
  const { html, text } = inquiryEmail({ business: v.business, kind, task: v.task, contact: v.contact, isEmail });
  const { error } = await new Resend(key).emails.send({
    // shortcut: Resend's test sender only delivers to the Resend account's own address.
    // Verify a domain in Resend and send from it if the inbox ever changes.
    from: "Wisdom Builds website <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    replyTo: isEmail ? v.contact : undefined,
    subject: `New inquiry: ${v.business.replace(/\s+/g, " ")}`,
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
