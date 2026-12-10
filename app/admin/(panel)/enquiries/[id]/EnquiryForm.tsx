"use client";

import { updateEnquiry } from "@/app/admin/actions/enquiries";
import { FormAlert, SubmitButton } from "@/components/admin/buttons";
import { SelectInput, TextArea } from "@/components/admin/fields";
import { useFormAction } from "@/components/admin/useFormAction";

export function EnquiryForm({ id, status, notes }: { id: string; status: string; notes: string }) {
  const { state, pending, onSubmit } = useFormAction(updateEnquiry.bind(null, id));

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <FormAlert ok={state.ok} message={state.message} />
      <SelectInput label="Status" name="status" defaultValue={status} className="max-w-xs">
        <option value="NEW">New</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="CLOSED">Closed</option>
      </SelectInput>
      <TextArea
        label="Private notes"
        name="notes"
        optional
        rows={5}
        defaultValue={notes}
        error={state.errors?.notes}
        hint="Only visible to admins. For example: called on Monday, sending fee proposal."
      />
      <SubmitButton pending={pending}>Save</SubmitButton>
    </form>
  );
}
