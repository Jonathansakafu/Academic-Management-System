"use client";

import { useFormState } from "react-dom";
import { FormField } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormState } from "@/lib/actions/admin/students";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function PaymentForm({
  t,
  action,
}: {
  t: Dictionary;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
}) {
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end">
      <FormField id="amount" label={t.fees.amountPaid} type="number" required error={state.fieldErrors?.amount} />
      <FormField
        id="method"
        label={t.fees.paymentMethod}
        required
        placeholder="mpesa / cash / bank"
        error={state.fieldErrors?.method}
      />
      <FormField
        id="referenceNo"
        label={`${t.fees.reference} (${t.common.optional})`}
        error={state.fieldErrors?.referenceNo}
      />
      <SubmitButton label={t.fees.recordPayment} pendingLabel={t.common.saving} />
      {state.error && (
        <p className="col-span-full font-body text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
