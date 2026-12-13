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

import { useState, useTransition } from "react";
import { sendInquiry } from "./send-inquiry";

const KINDS = ["Food", "Lodging & events", "Retail", "Booking", "Other"];

// Sends straight to my inbox through Resend (see send-inquiry.ts).
export function ContactForm({ email }: { email: string }) {
  const [sending, startSending] = useTransition();
  const [kind, setKind] = useState(KINDS[0]);

  return (
    <>
      <Toast.Provider placement="top end" />
      <Form
        className="relative flex flex-col gap-5 rounded-2xl bg-card p-5 text-ink shadow-[0_20px_40px_-28px_rgba(20,20,20,0.6)] sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          startSending(async () => {
            const result = await sendInquiry(data).catch(() => ({ ok: false as const, error: "Your message didn’t go through." }));
            if (result.ok) {
              form.reset();
              setKind(KINDS[0]);
              toast.success("Message sent", { description: "Thank you! I’ll reply within one working day." });
            } else {
              toast.danger(result.error, { description: `Please try again, or email me at ${email}.` });
            }
          });
        }}
      >
        {/* Bot trap: hidden from people and screen readers; bots that fill every field get ignored. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <TextField isRequired name="business">
          <Label>Business name</Label>
          <Input placeholder="e.g. Lola’s Bakeshop" />
          <FieldError />
        </TextField>

        <RadioGroup name="kind" value={kind} onChange={setKind} orientation="horizontal" className="flex flex-col gap-2">
          <Label>What kind of business?</Label>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {KINDS.map((k) => (
              <Radio key={k} value={k} className="group">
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
            <Input placeholder="e.g. Car wash" />
            <FieldError />
          </TextField>
        )}

        <TextField name="task">
          <Label>The task that takes up most of your time</Label>
          <TextArea placeholder="e.g. Answering “is this date free?” all day" className="min-h-24" />
          <Description>A sentence is enough.</Description>
        </TextField>

        <TextField isRequired name="contact">
          <Label>Your email or phone number</Label>
          <Input />
          <FieldError />
        </TextField>

        <Button type="submit" isDisabled={sending} className="h-12 self-start rounded-xl px-6 text-base font-bold">
          {sending ? "Sending…" : "Send"}
        </Button>
      </Form>
    </>
  );
}
