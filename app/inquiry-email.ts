// The email I receive for each inquiry. Tables and inline styles on purpose: Gmail and Outlook
// ignore most modern CSS. Every value typed by the visitor goes through `esc` before it lands in HTML.

export const LOGO_CID = "wisdom-builds-logo";

// `email` or `phone` may be empty, never both (checked in send-inquiry.ts).
export type Inquiry = { name: string; business: string; kind: string; task: string; email: string; phone: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function row(label: string, value: string, last = false) {
  return `<tr><td style="padding:14px 0;${last ? "" : "border-bottom:1px solid #eef0f1;"}">
  <div style="font:700 11px/1.4 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:#6a6d74;">${label}</div>
  <div style="font:400 16px/1.5 ${FONT};color:#111214;margin-top:4px;white-space:pre-wrap;">${esc(value)}</div>
</td></tr>`;
}

export function inquiryEmail(q: Inquiry) {
  const task = q.task || "Not filled in";
  // The grey line Gmail shows beside the subject in the inbox list.
  const preview = `${q.kind} · ${q.task || "No details given"}`.slice(0, 140);
  const reply = q.email
    ? { href: `mailto:${q.email}`, label: `Reply to ${q.email}` }
    : { href: `tel:${q.phone.replace(/[^\d+]/g, "")}`, label: `Call ${q.phone}` };

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>New inquiry</title></head>
<body style="margin:0;padding:0;background:#eef0f1;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef0f1;">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
    <tr><td style="background:#17140f;border-radius:16px 16px 0 0;padding:24px 28px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;"><img src="cid:${LOGO_CID}" width="40" height="40" alt="Wisdom Builds" style="display:block;border:0;border-radius:9px;"></td>
        <td style="vertical-align:middle;padding-left:12px;font:700 17px/1.2 ${FONT};color:#ffffff;">Wisdom Builds
          <div style="font:600 13px/1.4 ${FONT};color:#f3a06c;margin-top:2px;">By wisdom a house is built</div></td>
      </tr></table>
    </td></tr>
    <tr><td style="background:#c2410c;height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>
    <tr><td style="background:#ffffff;border-radius:0 0 16px 16px;padding:28px 28px 32px;">
      <div style="font:700 12px/1.4 ${FONT};letter-spacing:.1em;text-transform:uppercase;color:#b9400f;">New inquiry from your website</div>
      <h1 style="margin:8px 0 6px;font:800 26px/1.2 ${FONT};color:#111214;">${esc(q.business)}</h1>
      <div style="font:400 15px/1.5 ${FONT};color:#55585f;">${esc(q.kind)}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;border-top:1px solid #eef0f1;">
        ${row("Name", q.name)}
        ${row("What takes up most of their time", task)}
        ${row("Email", q.email || "Not given")}
        ${row("Phone number", q.phone || "Not given", true)}
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;"><tr>
        <td style="background:#c2410c;border-radius:10px;">
          <a href="${esc(reply.href)}" style="display:inline-block;padding:13px 22px;font:700 15px/1 ${FONT};color:#ffffff;text-decoration:none;">${esc(reply.label)}</a>
        </td>
      </tr></table>
    </td></tr>
    <tr><td align="center" style="padding:18px 8px 0;font:400 12px/1.5 ${FONT};color:#6a6d74;">
      Sent from the contact form on your Wisdom Builds portfolio.
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;

  const text = [
    `New inquiry from your website`,
    ``,
    `Name: ${q.name}`,
    `Business name: ${q.business}`,
    `Kind of business: ${q.kind}`,
    `What takes up most of their time: ${task}`,
    `Email: ${q.email || "Not given"}`,
    `Phone number: ${q.phone || "Not given"}`,
  ].join("\n");

  return { html, text };
}
