"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormState } from "@/lib/actions/admin/students";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type ClassOption = { id: string; name: string; academicYear: string };

export default function StudentForm({
  t,
  classes,
  action,
  mode,
  initial,
}: {
  t: Dictionary;
  classes: ClassOption[];
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  mode: "create" | "edit";
  initial?: {
    name: string;
    email: string;
    phone?: string | null;
    admissionNo: string;
    classId?: string | null;
    guardianName?: string | null;
    guardianPhone?: string | null;
    dateOfBirth?: string | null;
  };
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="name"
          label={t.common.name}
          required
          defaultValue={initial?.name}
          error={state.fieldErrors?.name}
        />
        <FormField
          id="email"
          label={t.common.email}
          type="email"
          required
          defaultValue={initial?.email}
          error={state.fieldErrors?.email}
        />
        <FormField
          id="phone"
          label={`${t.common.phone} (${t.common.optional})`}
          type="tel"
          defaultValue={initial?.phone ?? ""}
          error={state.fieldErrors?.phone}
        />
        <FormField
          id="admissionNo"
          label={t.students.admissionNo}
          required
          defaultValue={initial?.admissionNo}
          error={state.fieldErrors?.admissionNo}
        />
        <FormSelect
          id="classId"
          label={t.students.class}
          defaultValue={initial?.classId ?? ""}
          error={state.fieldErrors?.classId}
        >
          <option value="">{t.students.noClass}</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} — {c.academicYear}
            </option>
          ))}
        </FormSelect>
        <FormField
          id="dateOfBirth"
          label={`${t.common.date} (${t.common.optional})`}
          type="date"
          defaultValue={initial?.dateOfBirth ?? ""}
          error={state.fieldErrors?.dateOfBirth}
        />
        <FormField
          id="guardianName"
          label={`${t.students.guardian} (${t.common.optional})`}
          defaultValue={initial?.guardianName ?? ""}
          error={state.fieldErrors?.guardianName}
        />
        <FormField
          id="guardianPhone"
          label={`${t.students.guardian} ${t.common.phone} (${t.common.optional})`}
          type="tel"
          defaultValue={initial?.guardianPhone ?? ""}
          error={state.fieldErrors?.guardianPhone}
        />
        <FormField
          id="password"
          label={
            mode === "create"
              ? t.auth.password
              : `${t.auth.password} (${t.common.optional})`
          }
          type="password"
          required={mode === "create"}
          placeholder={mode === "edit" ? "••••••••" : undefined}
          error={state.fieldErrors?.password}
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
