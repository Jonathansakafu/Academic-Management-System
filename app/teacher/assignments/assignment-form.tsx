"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect, FormTextarea } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { createAssignment } from "@/lib/actions/teacher/assignments";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function AssignmentForm({
  t,
  options,
}: {
  t: Dictionary;
  options: { value: string; label: string }[];
}) {
  const [state, formAction] = useFormState(createAssignment, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <FormField id="title" label={t.common.name} required error={state.fieldErrors?.title} />
      <FormTextarea
        id="description"
        label={`${t.common.name} (${t.common.optional})`}
        error={state.fieldErrors?.description}
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormSelect id="classSubject" label={t.classes.title} required error={state.fieldErrors?.classSubject}>
          <option value="">{t.common.selectPlaceholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </FormSelect>
        <FormField id="dueDate" label={t.assignments.dueDate} type="date" required error={state.fieldErrors?.dueDate} />
        <FormField
          id="fileUrl"
          label={`${t.assignments.resourceLink} (${t.common.optional})`}
          type="url"
          placeholder="https://..."
          error={state.fieldErrors?.fileUrl}
        />
      </div>

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton label={t.assignments.addNew} pendingLabel={t.common.saving} />
    </form>
  );
}
