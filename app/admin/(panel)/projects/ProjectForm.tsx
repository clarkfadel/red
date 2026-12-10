"use client";

import { saveProject } from "@/app/admin/actions/projects";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { Checkbox, SelectInput, TextArea, TextInput } from "@/components/admin/fields";
import { useFormAction } from "@/components/admin/useFormAction";

export type ProjectFormValues = {
  title: string;
  slug: string;
  location: string;
  category: string;
  scope: string;
  role: string;
  summary: string;
  challenge: string;
  solutions: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

export function ProjectForm({ id, values }: { id: string | null; values: ProjectFormValues }) {
  const { state, pending, onSubmit } = useFormAction(saveProject.bind(null, id));
  const e = state.errors ?? {};

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormAlert ok={state.ok} message={state.message} />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput label="Project name" name="title" required defaultValue={values.title} error={e.title} className="sm:col-span-2" />
        <TextInput label="Location" name="location" required defaultValue={values.location} error={e.location} hint="For example: Dubai, UAE" />
        <SelectInput label="Type" name="category" defaultValue={values.category} error={e.category}>
          <option value="DESIGN_ENGINEERING">Design & engineering</option>
          <option value="CONTRACTING">Contractor support</option>
          <option value="CONSULTANCY">Consultancy</option>
        </SelectInput>
        <TextInput
          label="Scope (one line)"
          name="scope"
          required
          defaultValue={values.scope}
          error={e.scope}
          hint="Shown under the name on project cards."
          className="sm:col-span-2"
        />
        <TextInput label="Role" name="role" optional defaultValue={values.role} error={e.role} hint="For example: Lead Designer" />
        <TextInput
          label="Web address"
          name="slug"
          optional
          defaultValue={values.slug}
          error={e.slug}
          hint="The end of the link, e.g. kl-118-tower. Left empty, it is made from the name."
        />
      </div>

      <TextArea label="Summary" name="summary" optional rows={3} defaultValue={values.summary} error={e.summary} hint="One or two sentences at the top of the project page." />
      <TextArea label="The challenge" name="challenge" optional rows={5} defaultValue={values.challenge} error={e.challenge} />
      <TextArea
        label="Contribution to the solution"
        name="solutions"
        optional
        rows={7}
        defaultValue={values.solutions.join("\n")}
        error={e.solutions}
        hint="One point per line. They are lettered A, B, C… on the website."
      />

      <div className="grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
        <Checkbox label="Show on the website" name="published" defaultChecked={values.published} hint="Untick to hide it without deleting." />
        <Checkbox label="Feature on the home page" name="featured" defaultChecked={values.featured} hint="Up to 6 featured projects are shown." />
        <TextInput
          label="Order"
          name="sortOrder"
          type="number"
          min={0}
          step={1}
          defaultValue={values.sortOrder}
          error={e.sortOrder}
          hint="Lower numbers appear first."
        />
      </div>

      <div className="flex justify-end border-t border-line pt-6">
        <SubmitButton pending={pending}>{id ? "Save changes" : "Create project"}</SubmitButton>
      </div>
    </form>
  );
}
