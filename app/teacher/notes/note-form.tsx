"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { createNote } from "@/lib/actions/teacher/notes";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function NoteForm({
  t,
  options,
}: {
  t: Dictionary;
  options: { value: string; label: string }[];
}) {
  const [state, formAction] = useFormState(createNote, {});

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end">
      <FormField id="title" label={t.common.name} required error={state.fieldErrors?.title} />
      <FormSelect id="classSubject" label={t.classes.title} required error={state.fieldErrors?.classSubject}>
        <option value="">{t.common.selectPlaceholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </FormSelect>
      <FormField id="fileUrl" label={t.assignments.resourceLink} type="url" required placeholder="https://..." error={state.fieldErrors?.fileUrl} />
      <SubmitButton label={t.notes.addNew} pendingLabel={t.common.saving} />
      {state.error && (
        <p className="col-span-full font-body text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
