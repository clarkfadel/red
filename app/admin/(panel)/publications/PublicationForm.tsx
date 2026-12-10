"use client";

import { savePublication } from "@/app/admin/actions/publications";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { Checkbox, TextInput } from "@/components/admin/fields";
import { useFormAction } from "@/components/admin/useFormAction";

export type PublicationValues = { title: string; year: number | ""; outlet: string; url: string; published: boolean };

export function PublicationForm({ id, values }: { id: string | null; values: PublicationValues }) {
  const { state, pending, onSubmit } = useFormAction(savePublication.bind(null, id));
  const e = state.errors ?? {};

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <FormAlert ok={state.ok} message={state.message} />
      <TextInput label="Title" name="title" required defaultValue={values.title} error={e.title} />
      <div className="grid gap-5 sm:grid-cols-[8rem_1fr]">
        <TextInput label="Year" name="year" type="number" inputMode="numeric" required defaultValue={values.year} error={e.year} />
        <TextInput label="Published in" name="outlet" required defaultValue={values.outlet} error={e.outlet} hint="For example: LinkedIn, WFM Media" />
      </div>
      <TextInput label="Link" name="url" type="url" required defaultValue={values.url} error={e.url} placeholder="https://" />
      <Checkbox label="Show on the website" name="published" defaultChecked={values.published} />
      <SubmitButton pending={pending}>{id ? "Save changes" : "Add publication"}</SubmitButton>
    </form>
  );
}
