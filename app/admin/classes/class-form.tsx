"use client";

import { useFormState } from "react-dom";
import { FormField } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormState } from "@/lib/actions/admin/students";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function ClassForm({
  t,
  action,
  mode,
  initial,
}: {
  t: Dictionary;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  mode: "create" | "edit";
  initial?: { name: string; stream?: string | null; academicYear: string };
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="name"
          label={t.common.name}
          required
          defaultValue={initial?.name}
          placeholder="Form 1A"
          error={state.fieldErrors?.name}
        />
        <FormField
          id="stream"
          label={`${t.classes.stream} (${t.common.optional})`}
          defaultValue={initial?.stream ?? ""}
          error={state.fieldErrors?.stream}
        />
        <FormField
          id="academicYear"
          label={t.classes.academicYear}
          required
          defaultValue={initial?.academicYear}
          placeholder="2026"
          error={state.fieldErrors?.academicYear}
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
