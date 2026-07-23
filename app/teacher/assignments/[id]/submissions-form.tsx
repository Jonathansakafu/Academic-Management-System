"use client";

import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/admin/submit-button";
import { gradeSubmissions } from "@/lib/actions/teacher/assignments";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type Submission = {
  id: string;
  studentName: string;
  fileUrl: string;
  submittedAt: string;
  grade: string | null;
  feedback: string | null;
};

export default function SubmissionsForm({
  t,
  assignmentId,
  submissions,
}: {
  t: Dictionary;
  assignmentId: string;
  submissions: Submission[];
}) {
  const action = gradeSubmissions.bind(null, assignmentId);
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {submissions.map((s) => (
        <div key={s.id} className="rounded-lg border border-ink/10 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-body text-sm font-medium text-ink">{s.studentName}</p>
              <a
                href={s.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="font-body text-xs text-navy underline hover:text-gold"
              >
                {s.fileUrl}
              </a>
              <p className="font-body text-[11px] text-ink/40">
                {t.assignments.submittedOn}: {s.submittedAt}
              </p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
                {t.assignments.grade}
              </label>
              <input
                name={`grade_${s.id}`}
                defaultValue={s.grade ?? ""}
                className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3 py-2 font-body text-sm text-ink focus-visible:border-gold"
              />
            </div>
            <div>
              <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
                {t.assignments.feedback}
              </label>
              <input
                name={`feedback_${s.id}`}
                defaultValue={s.feedback ?? ""}
                className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3 py-2 font-body text-sm text-ink focus-visible:border-gold"
              />
            </div>
          </div>
        </div>
      ))}

      {submissions.length > 0 && (
        <div className="flex items-center gap-4">
          <SubmitButton label={t.assignments.giveFeedback} pendingLabel={t.common.saving} />
          {state.success && (
            <span className="font-body text-sm text-green-700">{t.common.success}</span>
          )}
        </div>
      )}
      {!submissions.length && (
        <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
      )}
    </form>
  );
}
