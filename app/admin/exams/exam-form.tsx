"use client";

import { useFormState } from "react-dom";
import { FormField } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { createExam } from "@/lib/actions/admin/exams";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function ExamForm({ t }: { t: Dictionary }) {
  const [state, formAction] = useFormState(createExam, {});

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end">
      <FormField
        id="name"
        label={t.exams.examName}
        required
        placeholder="CAT 2"
        error={state.fieldErrors?.name}
      />
      <FormField id="term" label={t.exams.term} required placeholder="Term 1" error={state.fieldErrors?.term} />
      <FormField
        id="academicYear"
        label={t.exams.academicYear}
        required
        placeholder="2026"
        error={state.fieldErrors?.academicYear}
      />
      <SubmitButton label={t.exams.addNew} pendingLabel={t.common.saving} />
      {state.error && (
        <p className="col-span-full font-body text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
