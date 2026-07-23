"use client";

import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/admin/submit-button";
import { submitAssignment } from "@/lib/actions/student/assignments";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function SubmitForm({
  t,
  assignmentId,
  defaultValue,
}: {
  t: Dictionary;
  assignmentId: string;
  defaultValue?: string;
}) {
  const action = submitAssignment.bind(null, assignmentId);
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="mt-3 flex flex-wrap items-end gap-3">
      <div className="min-w-[16rem] flex-1">
        <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
          {t.assignments.submissionLink}
        </label>
        <input
          name="fileUrl"
          type="url"
          required
          defaultValue={defaultValue}
          placeholder="https://..."
          className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
        />
        {state.fieldErrors?.fileUrl && (
          <p className="mt-1 font-body text-xs text-red-600">{state.fieldErrors.fileUrl}</p>
        )}
      </div>
      <SubmitButton label={t.assignments.submit} pendingLabel={t.common.submitting} />
    </form>
  );
}
