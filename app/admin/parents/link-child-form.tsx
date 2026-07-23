"use client";

import { useFormState } from "react-dom";
import { FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { linkChild } from "@/lib/actions/admin/parents";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function LinkChildForm({
  t,
  parentId,
  students,
}: {
  t: Dictionary;
  parentId: string;
  students: { id: string; label: string }[];
}) {
  const [state, formAction] = useFormState(linkChild, {});

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
      <input type="hidden" name="parentId" value={parentId} />
      <FormSelect id="studentId" label={t.students.title} error={state.fieldErrors?.studentId}>
        <option value="">{t.common.selectPlaceholder}</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </FormSelect>
      <SubmitButton label={t.parents.linkChild} pendingLabel={t.common.saving} />
      {state.error && (
        <p className="col-span-full font-body text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
