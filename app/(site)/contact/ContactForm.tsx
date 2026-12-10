"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { ArrowRight, Check } from "@/components/icons";
import { submitEnquiry, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

function Field({
  name,
  label,
  error,
  defaultValue,
  required,
  type = "text",
  autoComplete,
  hint,
}: {
  name: string;
  label: string;
  error?: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  hint?: string;
}) {
  const describedBy = [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label} {required ? <span className="text-red" aria-hidden>*</span> : <span className="font-normal text-subtle">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="field"
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ services }: { services: string[] }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className="border border-line bg-white p-8 outline-none sm:p-10" role="status">
        <span className="inline-flex size-12 items-center justify-center bg-red text-white">
          <Check size={26} />
        </span>
        <h2 className="mt-6 text-2xl font-bold tracking-tight">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-3 leading-relaxed text-muted">
          We have received your message and will reply by email, usually within two working days.
        </p>
        <Link href="/projects" className="link-arrow mt-8">
          Explore our project experience <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="relative border border-line bg-white p-6 sm:p-10">
      {state.status === "error" && state.message && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 border-l-2 border-red bg-red-soft px-4 py-3 text-sm font-medium text-red-dark outline-none"
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Full name" required autoComplete="name" defaultValue={v.name} error={e.name} />
        <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={v.email} error={e.email} />
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <Field name="company" label="Company" autoComplete="organization" defaultValue={v.company} error={e.company} />

        <div>
          <label htmlFor="service" className="field-label">
            Service needed <span className="font-normal text-subtle">(optional)</span>
          </label>
          <select id="service" name="service" defaultValue={v.service ?? ""} className="field">
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <Field name="location" label="Project location" defaultValue={v.location} error={e.location} hint="City and country" />

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            About the project <span className="text-red" aria-hidden>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            defaultValue={v.message}
            aria-invalid={e.message ? true : undefined}
            aria-describedby={e.message ? "message-error" : "message-hint"}
            className="field resize-y"
            placeholder="Building type, façade systems, current stage and what you need from us."
          />
          {e.message ? (
            <p id="message-error" className="field-error">
              {e.message}
            </p>
          ) : (
            <p id="message-hint" className="mt-1.5 text-xs text-subtle">
              Drawings can be shared once we reply.
            </p>
          )}
        </div>
      </div>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-subtle sm:max-w-xs">
          We use your details only to reply to this enquiry. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-red">
            privacy notice
          </Link>
          .
        </p>
        <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
          {pending ? "Sending…" : "Send enquiry"}
          {!pending && <ArrowRight size={16} />}
        </button>
      </div>
    </form>
  );
}
