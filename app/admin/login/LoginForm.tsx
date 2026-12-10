"use client";

import { login } from "@/app/admin/actions/auth";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { useFormAction } from "@/components/admin/useFormAction";

export function LoginForm() {
  const { state, pending, onSubmit } = useFormAction(login);

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5">
      <FormAlert message={state.message} />
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required autoFocus className="field" />
      </div>
      <div>
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      <SubmitButton className="btn-primary w-full" pendingText="Signing in…" pending={pending}>
        Sign in
      </SubmitButton>
    </form>
  );
}
