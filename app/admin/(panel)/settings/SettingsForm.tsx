"use client";

import { saveSettings } from "@/app/admin/actions/settings";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { TextInput } from "@/components/admin/fields";
import { useFormAction } from "@/components/admin/useFormAction";

type Values = { email: string; projectsEmail: string; phone: string; location: string; linkedinUrl: string; notifyEmail: string };

export function SettingsForm({ values, mailReady }: { values: Values; mailReady: boolean }) {
  const { state, pending, onSubmit } = useFormAction(saveSettings);
  const e = state.errors ?? {};

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <FormAlert ok={state.ok} message={state.message} />

      <fieldset className="space-y-5">
        <legend className="mb-4 text-sm font-bold tracking-wide uppercase">Shown on the website</legend>
        <TextInput label="Public email" name="email" type="email" optional defaultValue={values.email} error={e.email} />
        <TextInput label="Projects email" name="projectsEmail" type="email" optional defaultValue={values.projectsEmail} error={e.projectsEmail} hint="For project enquiries. Left empty, only the public email is shown." />
        <TextInput label="Phone" name="phone" type="tel" optional defaultValue={values.phone} error={e.phone} hint="Include the country code, e.g. +971 50 000 0000" />
        <TextInput label="Location" name="location" optional defaultValue={values.location} error={e.location} hint="For example: Dubai, United Arab Emirates" />
        <TextInput label="LinkedIn page" name="linkedinUrl" type="url" optional defaultValue={values.linkedinUrl} error={e.linkedinUrl} placeholder="https://www.linkedin.com/…" />
      </fieldset>

      <fieldset className="space-y-5 border-t border-line pt-6">
        <legend className="mb-4 pt-6 text-sm font-bold tracking-wide uppercase">Enquiry alerts</legend>
        <TextInput
          label="Send new enquiry alerts to"
          name="notifyEmail"
          type="email"
          optional
          defaultValue={values.notifyEmail}
          error={e.notifyEmail}
          hint={
            mailReady
              ? "Left empty, alerts go to the public email above."
              : "Email sending is not set up on the server yet (SMTP settings), so alerts are not sent. Enquiries always appear in the admin."
          }
        />
      </fieldset>

      <div className="flex justify-end border-t border-line pt-6">
        <SubmitButton pending={pending}>Save settings</SubmitButton>
      </div>
    </form>
  );
}
