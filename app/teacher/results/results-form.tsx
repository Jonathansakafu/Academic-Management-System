"use client";

import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveResults } from "@/lib/actions/teacher/results";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type StudentResult = {
  id: string;
  name: string;
  marks: string;
  grade: string;
  remarks: string;
};

export default function ResultsForm({
  t,
  examId,
  classId,
  subjectId,
  students,
}: {
  t: Dictionary;
  examId: string;
  classId: string;
  subjectId: string;
  students: StudentResult[];
}) {
  const action = saveResults.bind(null, examId, classId, subjectId);
  const [state, formAction] = useFormState(action, {});

  return (
    <form action={formAction}>
      <div className="overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.name}</th>
              <th className="px-5 py-3">{t.exams.marks}</th>
              <th className="px-5 py-3">{t.exams.grade}</th>
              <th className="px-5 py-3">{t.exams.remarks}</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{s.name}</td>
                <td className="px-5 py-3">
                  <input
                    name={`marks_${s.id}`}
                    type="number"
                    step="0.01"
                    defaultValue={s.marks}
                    className="w-24 rounded-md border border-ink/15 bg-white px-3 py-1.5 font-body text-sm text-ink focus-visible:border-gold"
                  />
                </td>
                <td className="px-5 py-3">
                  <input
                    name={`grade_${s.id}`}
                    defaultValue={s.grade}
                    className="w-20 rounded-md border border-ink/15 bg-white px-3 py-1.5 font-body text-sm text-ink focus-visible:border-gold"
                  />
                </td>
                <td className="px-5 py-3">
                  <input
                    name={`remarks_${s.id}`}
                    defaultValue={s.remarks}
                    className="w-full rounded-md border border-ink/15 bg-white px-3 py-1.5 font-body text-sm text-ink focus-visible:border-gold"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!students.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>

      {students.length > 0 && (
        <div className="mt-4 flex items-center gap-4">
          <SubmitButton label={t.exams.enterResults} pendingLabel={t.common.saving} />
          {state.success && (
            <span className="font-body text-sm text-green-700">{t.common.success}</span>
          )}
          {state.error && <span className="font-body text-sm text-red-600">{state.error}</span>}
        </div>
      )}
    </form>
  );
}
