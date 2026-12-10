import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Common = { label: string; name: string; error?: string; hint?: ReactNode; optional?: boolean; className?: string };

function Label({ name, label, optional }: { name: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={name} className="field-label">
      {label} {optional && <span className="font-normal text-subtle">(optional)</span>}
    </label>
  );
}

function Help({ name, error, hint }: { name: string; error?: string; hint?: ReactNode }) {
  if (error)
    return (
      <p id={`${name}-error`} className="field-error">
        {error}
      </p>
    );
  if (hint)
    return (
      <p id={`${name}-hint`} className="mt-1.5 text-xs leading-relaxed text-subtle">
        {hint}
      </p>
    );
  return null;
}

function describedBy(name: string, error?: string, hint?: ReactNode) {
  return error ? `${name}-error` : hint ? `${name}-hint` : undefined;
}

export function TextInput({
  label,
  name,
  error,
  hint,
  optional,
  className,
  ...props
}: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "name">) {
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className="field"
        {...props}
      />
      <Help name={name} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  label,
  name,
  error,
  hint,
  optional,
  className,
  ...props
}: Common & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name">) {
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <textarea
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className="field resize-y leading-relaxed"
        {...props}
      />
      <Help name={name} error={error} hint={hint} />
    </div>
  );
}

export function SelectInput({
  label,
  name,
  error,
  hint,
  optional,
  className,
  children,
  ...props
}: Common & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name">) {
  return (
    <div className={className}>
      <Label name={name} label={label} optional={optional} />
      <select
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className="field"
        {...props}
      >
        {children}
      </select>
      <Help name={name} error={error} hint={hint} />
    </div>
  );
}

export function Checkbox({
  label,
  name,
  hint,
  defaultChecked,
  className,
}: {
  label: string;
  name: string;
  hint?: string;
  defaultChecked?: boolean;
  className?: string;
}) {
  return (
    <label htmlFor={name} className={cn("flex cursor-pointer items-start gap-3", className)}>
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-red"
      />
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-subtle">{hint}</span>}
      </span>
    </label>
  );
}
