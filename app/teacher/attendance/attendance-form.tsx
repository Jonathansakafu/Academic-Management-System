"use client";

import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveAttendance } from "@/lib/actions/teacher/attendance";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type Student = { id: string; name: string; admissionNo: string };

const STATUSES = ["PRESENT", "ABSENT", "LATE", "EXCUSED"] as const;

export default function AttendanceForm({
  t,
  classId,
  date,
  students,
  existing,
}: {
  t: Dictionary;
  classId: string;
  date: string;
  students: Student[];
  existing: Record<string, string>;
}) {
  const action = saveAttendance.bind(null, classId, date);
  const [state, formAction] = useFormState(action, {});

  const statusLabel: Record<string, string> = {
    PRESENT: t.attendance.present,
    ABSENT: t.attendance.absent,
    LATE: t.attendance.late,
    EXCUSED: t.attendance.excused,
  };

  return (
    <form action={formAction}>
      <div className="overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.name}</th>
              <th className="px-5 py-3">{t.students.admissionNo}</th>
              <th className="px-5 py-3">{t.common.status}</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{s.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{s.admissionNo}</td>
                <td className="px-5 py-3">
                  <select
                    name={`status_${s.id}`}
                    defaultValue={existing[s.id] ?? "PRESENT"}
                    className="rounded-md border border-ink/15 bg-white px-3 py-1.5 font-body text-sm text-ink focus-visible:border-gold"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {statusLabel[status]}
                      </option>
                    ))}
                  </select>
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
          <SubmitButton label={t.attendance.submit} pendingLabel={t.common.saving} />
          {state.success && (
            <span className="font-body text-sm text-green-700">{t.common.success}</span>
          )}
          {state.error && <span className="font-body text-sm text-red-600">{state.error}</span>}
        </div>
      )}
    </form>
  );
}
