"use client";

import { changePassword, createAdmin } from "@/app/admin/actions/account";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { TextInput } from "@/components/admin/fields";
import { useFormAction } from "@/components/admin/useFormAction";

export function PasswordForm() {
  const { state, pending, onSubmit, formRef } = useFormAction(changePassword, { resetOnSuccess: true });
  const e = state.errors ?? {};

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <FormAlert ok={state.ok} message={state.message} />
      <TextInput label="Current password" name="current" type="password" autoComplete="current-password" required error={e.current} />
      <TextInput
        label="New password"
        name="next"
        type="password"
        autoComplete="new-password"
        required
        error={e.next}
        hint="At least 10 characters. A short sentence is easy to remember and hard to guess."
      />
      <TextInput label="Repeat new password" name="confirm" type="password" autoComplete="new-password" required error={e.confirm} />
      <SubmitButton pending={pending}>Change password</SubmitButton>
    </form>
  );
}

export function AddAdminForm() {
  const { state, pending, onSubmit, formRef } = useFormAction(createAdmin, { resetOnSuccess: true });
  const e = state.errors ?? {};

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <FormAlert ok={state.ok} message={state.message} />
      <TextInput label="Name" name="name" required autoComplete="off" error={e.name} />
      <TextInput label="Email" name="email" type="email" required autoComplete="off" error={e.email} />
      <TextInput
        label="Temporary password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
        error={e.password}
        hint="At least 10 characters. Share it privately; they can change it after signing in."
      />
      <SubmitButton pending={pending} pendingText="Adding…">
        Add admin
      </SubmitButton>
    </form>
  );
}
