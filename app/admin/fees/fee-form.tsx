"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormState } from "@/lib/actions/admin/students";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function FeeForm({
  t,
  action,
  mode,
  students,
  initial,
}: {
  t: Dictionary;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  mode: "create" | "edit";
  students?: { id: string; label: string }[];
  initial?: {
    studentId: string;
    term: string;
    academicYear: string;
    amountDue: number;
    dueDate: string;
  };
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {mode === "create" ? (
          <FormSelect
            id="studentId"
            label={t.students.title}
            required
            error={state.fieldErrors?.studentId}
          >
            <option value="">{t.common.selectPlaceholder}</option>
            {students?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </FormSelect>
        ) : (
          <input type="hidden" name="studentId" value={initial?.studentId} />
        )}
        <FormField
          id="term"
          label={t.fees.term}
          required
          defaultValue={initial?.term}
          placeholder="Term 1"
          error={state.fieldErrors?.term}
        />
        <FormField
          id="academicYear"
          label={t.classes.academicYear}
          required
          defaultValue={initial?.academicYear}
          placeholder="2026"
          error={state.fieldErrors?.academicYear}
        />
        <FormField
          id="amountDue"
          label={t.fees.amountDue}
          type="number"
          required
          defaultValue={initial ? String(initial.amountDue) : undefined}
          error={state.fieldErrors?.amountDue}
        />
        <FormField
          id="dueDate"
          label={t.fees.dueDate}
          type="date"
          required
          defaultValue={initial?.dueDate}
          error={state.fieldErrors?.dueDate}
        />
      </div>

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton
        label={mode === "create" ? t.common.create : t.common.update}
        pendingLabel={t.common.saving}
      />
    </form>
  );
}
