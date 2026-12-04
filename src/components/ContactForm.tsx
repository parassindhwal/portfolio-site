"use client";

import { useActionState } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted/70 focus-visible:border-accent aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="flex items-center gap-2 rounded-lg border border-border bg-surface p-4 text-sm">
        <Check size={18} className="text-accent" aria-hidden /> {state.message}
      </p>
    );
  }

  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};

  return (
    <form action={action} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={err.name?.[0]}>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name}
            aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} className={inputClass} />
        </Field>
        <Field label="Email" name="email" error={err.email?.[0]}>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email}
            aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} className={inputClass} />
        </Field>
      </div>
      <Field label="Subject" name="subject" optional error={err.subject?.[0]}>
        <input id="subject" name="subject" defaultValue={v.subject} className={inputClass} />
      </Field>
      <Field label="Message" name="message" error={err.message?.[0]}>
        <textarea id="message" name="message" rows={5} required defaultValue={v.message}
          aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined}
          className={`${inputClass} resize-y`} />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
          {pending ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-sm text-danger">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}

function Field({
  label, name, optional, error, children,
}: { label: string; name: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
