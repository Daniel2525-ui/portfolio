"use client";

import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  Radio,
  RadioGroup,
  TextArea,
  TextField,
  Toast,
  toast,
} from "@heroui/react";

import { useState, useTransition, type ReactNode } from "react";
import { EMPTY_NOTE, NotePreview } from "./note-preview";
import { sendInquiry } from "./send-inquiry";

const KINDS = ["Food", "Lodging & events", "Retail", "Booking", "Other"];

// Sends straight to my inbox through Resend (see send-inquiry.ts).
// `children` is the intro beside the form. The preview sits under the intro, or under the form when stacked.
export function ContactForm({ email, children }: { email: string; children: ReactNode }) {
  const [sending, startSending] = useTransition();
  const [kind, setKind] = useState(KINDS[0]);
  const [kindPicked, setKindPicked] = useState(false);
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState(EMPTY_NOTE);
  const [sentBy, setSentBy] = useState<string | null>(null);

  const pickKind = (k: string) => {
    setKind(k);
    setKindPicked(true);
    setSentBy(null);
  };

  return (
    <div
      className="relative grid gap-10 @2xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @2xl:grid-rows-[auto_1fr] @2xl:gap-y-8"
      // On the wrapper because HeroUI's Form has no onInput prop.
      onInput={(e) => {
        const form = (e.target as HTMLInputElement).form;
        if (!form) return;
        const data = new FormData(form);
        const get = (key: string) => String(data.get(key) ?? "");
        setNote({ name: get("name"), business: get("business"), task: get("task"), reach: get("email") || get("phone") });
        setSentBy(null);
      }}
    >
      <Toast.Provider placement="top end" />
      {children}
      <Form
        className="@container relative @2xl:col-start-2 @2xl:row-span-2 @2xl:row-start-1 flex flex-col gap-5 rounded-2xl bg-card p-5 text-ink shadow-[0_20px_40px_-28px_rgba(20,20,20,0.6)] sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          startSending(async () => {
            const result = await sendInquiry(data).catch(() => ({ ok: false as const, error: "Your message didn’t go through." }));
            if (result.ok) {
              form.reset();
              setKind(KINDS[0]);
              setKindPicked(false);
              setPhone("");
              setNote(EMPTY_NOTE);
              setSentBy(String(data.get("name")).trim());
              toast.success("Message sent", { description: "Thank you! I’ll reply within one working day." });
            } else {
              toast.danger(result.error, { description: `Please try again, or email me at ${email}.` });
            }
          });
        }}
      >
        {/* Bot trap: hidden from people and screen readers; bots that fill every field get ignored. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="grid gap-5 @md:grid-cols-2">
          <TextField isRequired name="name" autoComplete="name">
            <Label>Your name</Label>
            <Input className="h-11" placeholder="e.g. Maria Santos" />
            <FieldError />
          </TextField>
          <TextField isRequired name="business" autoComplete="organization">
            <Label>Business name</Label>
            <Input className="h-11" placeholder="e.g. Lola’s Bakeshop" />
            <FieldError />
          </TextField>
        </div>

        <RadioGroup name="kind" value={kind} onChange={pickKind} orientation="horizontal" className="flex flex-col gap-2">
          <Label>What kind of business?</Label>
          <div className="flex flex-wrap gap-x-5">
            {KINDS.map((k) => (
              <Radio key={k} value={k} className="group min-h-11 justify-center">
                <Radio.Content>
                  <Radio.Control className="size-5 border-2 border-subtle group-data-[selected]:border-accent">
                    <Radio.Indicator />
                  </Radio.Control>
                  {k}
                </Radio.Content>
              </Radio>
            ))}
          </div>
        </RadioGroup>

        {kind === "Other" && (
          <TextField isRequired name="kindOther" className="-mt-2">
            <Label>What kind of business is it?</Label>
            <Input className="h-11" placeholder="e.g. Car wash" />
            <FieldError />
          </TextField>
        )}

        <TextField name="task">
          <Label>The task that takes up most of your time</Label>
          <TextArea placeholder="e.g. Answering “is this date free?” all day" className="min-h-24" />
          <Description>A sentence is enough.</Description>
        </TextField>

        <div role="group" aria-label="How to reach you" aria-describedby="reach-hint" className="flex flex-col gap-2">
          <div className="grid gap-5 @md:grid-cols-2">
            {/* Not marked required, because a phone number will do instead. */}
            <TextField
              name="email"
              type="email"
              autoComplete="email"
              validate={(v) => (v.trim() || phone.trim() ? null : "Add an email or a phone number.")}
            >
              <Label>Email</Label>
              <Input className="h-11" />
              <FieldError />
            </TextField>
            <TextField name="phone" type="tel" autoComplete="tel" value={phone} onChange={setPhone}>
              <Label>Phone number</Label>
              <Input className="h-11" />
            </TextField>
          </div>
          <p id="reach-hint" className="text-xs text-muted">
            An email or a phone number is enough.
          </p>
        </div>

        <Button type="submit" isDisabled={sending} className="h-12 self-start rounded-xl px-6 text-base font-bold">
          {sending ? "Sending…" : "Send"}
        </Button>
      </Form>
      <NotePreview note={note} kind={kindPicked ? kind : null} sentBy={sentBy} className="@2xl:col-start-1 @2xl:row-start-2" />
    </div>
  );
}
