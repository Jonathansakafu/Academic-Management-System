"use client";

import { useFormState } from "react-dom";
import { FormField } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { createParent } from "@/lib/actions/admin/parents";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function ParentForm({ t }: { t: Dictionary }) {
  const [state, formAction] = useFormState(createParent, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="name" label={t.common.name} required error={state.fieldErrors?.name} />
        <FormField id="email" label={t.common.email} type="email" required error={state.fieldErrors?.email} />
        <FormField
          id="phone"
          label={`${t.common.phone} (${t.common.optional})`}
          type="tel"
          error={state.fieldErrors?.phone}
        />
        <FormField id="password" label={t.auth.password} type="password" required error={state.fieldErrors?.password} />
      </div>

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton label={t.parents.addNew} pendingLabel={t.common.saving} />
    </form>
  );
}
