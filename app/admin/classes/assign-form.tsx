"use client";

import { useFormState } from "react-dom";
import { FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { assignSubjectTeacher } from "@/lib/actions/admin/classes";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function AssignForm({
  t,
  classId,
  subjects,
  teachers,
}: {
  t: Dictionary;
  classId: string;
  subjects: { id: string; name: string }[];
  teachers: { id: string; name: string }[];
}) {
  const [state, formAction] = useFormState(assignSubjectTeacher, {});

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
      <input type="hidden" name="classId" value={classId} />
      <FormSelect id="subjectId" label={t.subjects.title} error={state.fieldErrors?.subjectId}>
        <option value="">{t.common.selectPlaceholder}</option>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </FormSelect>
      <FormSelect id="teacherId" label={t.teachers.title} error={state.fieldErrors?.teacherId}>
        <option value="">{t.common.selectPlaceholder}</option>
        {teachers.map((tc) => (
          <option key={tc.id} value={tc.id}>
            {tc.name}
          </option>
        ))}
      </FormSelect>
      <SubmitButton label={t.common.add} pendingLabel={t.common.saving} />
      {state.error && (
        <p className="col-span-full font-body text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
