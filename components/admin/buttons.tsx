"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  pendingText = "Saving…",
  className = "btn-primary",
  pending: pendingProp,
}: {
  children: ReactNode;
  pendingText?: string;
  className?: string;
  /** Pass when the form is submitted with useFormAction (useFormStatus does not see those submits). */
  pending?: boolean;
}) {
  const status = useFormStatus();
  const pending = pendingProp ?? status.pending;
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : children}
    </button>
  );
}

/** A one-button form that asks for confirmation before running a destructive action. */
export function ConfirmButton({
  action,
  confirm,
  children,
  className = "btn-danger",
  pendingText = "Working…",
}: {
  action: () => Promise<void>;
  confirm: string;
  children: ReactNode;
  className?: string;
  pendingText?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirm)) event.preventDefault();
      }}
    >
      <SubmitButton className={className} pendingText={pendingText}>
        {children}
      </SubmitButton>
    </form>
  );
}

export function FormAlert({ ok, message }: { ok?: boolean; message?: string }) {
  if (!message) return null;
  return (
    <div
      role={ok ? "status" : "alert"}
      className={cn(
        "border-l-2 px-4 py-3 text-sm font-medium",
        ok ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-red bg-red-soft text-red-dark",
      )}
    >
      {message}
    </div>
  );
}
