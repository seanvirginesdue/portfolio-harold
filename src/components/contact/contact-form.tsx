"use client";

import { CircleAlert, CircleCheck, LoaderCircle, MailOpen } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  buildMailto,
  emptyContact,
  sendMessage,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

/** `drafted` means an email app was asked to open. It never claims delivery. */
type Status = "idle" | "sending" | "sent" | "drafted" | "error";

const fields = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 200 },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off", maxLength: 150 },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off", maxLength: 1500 },
] as const;

interface ContactFormProps {
  email: string;
  /** Web3Forms key. When empty, the form falls back to the visitor's email app. */
  accessKey: string;
}

export function ContactForm({ email, accessKey }: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as keyof ContactValues;
    setValues((current) => ({ ...current, [name]: event.target.value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "sending") setStatus("idle");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus("idle");
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    if (!accessKey) {
      window.location.href = buildMailto(email, values);
      setStatus("drafted");
      return;
    }

    const botcheck = new FormData(event.currentTarget).has("botcheck");
    setStatus("sending");
    try {
      await sendMessage(accessKey, values, botcheck);
      setValues(emptyContact);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      aria-label="Contact"
      className="grid gap-5 rounded-feature bg-white/[0.06] p-6 ring-1 ring-night-line md:p-9"
    >
      {fields.map(({ name, label, type, ...attributes }) => {
        const error = errors[name];
        const shared = {
          ...attributes,
          id: `contact-${name}`,
          name,
          value: values[name],
          onChange: update,
          required: true,
          readOnly: sending,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${name}-error` : undefined,
          className: cn(
            "w-full rounded-2xl bg-white/[0.08] px-4 py-3 text-[1.0625rem] text-white ring-1 transition duration-300 hover:bg-white/[0.11]",
            error ? "ring-rose-400" : "ring-white/20",
          ),
        };
        return (
          <div key={name}>
            <label htmlFor={shared.id} className="mb-2 block font-medium">
              {label}
            </label>
            {type === "textarea" ? (
              <textarea {...shared} rows={5} className={cn(shared.className, "resize-y")} />
            ) : (
              <input {...shared} type={type} />
            )}
            {error && (
              <p id={`contact-${name}-error`} className="mt-2 text-[0.9375rem] text-rose-300">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-white px-6 text-[1.0625rem] font-medium text-ink transition duration-300 ease-premium hover:bg-white/85 active:scale-[0.98] disabled:opacity-70"
      >
        {sending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {sending ? "Sending…" : accessKey ? "Send message" : "Continue in email app"}
      </button>

      <div role="status" className="leading-relaxed empty:hidden">
        {status === "sent" && (
          <p className="flex gap-3">
            <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-emerald-400" />
            Message sent. Thank you, I&apos;ll reply by email.
          </p>
        )}
        {status === "drafted" && (
          <p className="flex gap-3">
            <MailOpen aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-bright" />
            <span>
              Your message is ready in your email app. Press send there to deliver it. If nothing opened, write to{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-4">
                {email}
              </a>
              .
            </span>
          </p>
        )}
        {status === "error" && (
          <p className="flex gap-3">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-rose-300" />
            <span>
              Your message wasn&apos;t sent. Try again, or{" "}
              <a href={buildMailto(email, values)} className="underline underline-offset-4">
                send it from your email app
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
