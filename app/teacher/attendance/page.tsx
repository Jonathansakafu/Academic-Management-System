import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AttendanceForm from "./attendance-form";

export default async function TeacherAttendancePage({
  searchParams,
}: {
  searchParams: { classId?: string; date?: string };
}) {
  const { t } = getDictionary();
  const teacher = await getCurrentTeacher();

  const classes = Array.from(
    new Map(
      (teacher?.classSubjects ?? []).map((cs) => [cs.classId, cs.class])
    ).values()
  );

  const classId = searchParams.classId ?? classes[0]?.id ?? "";
  const date = searchParams.date ?? new Date().toISOString().slice(0, 10);

  const students = classId
    ? await db.student.findMany({
        where: { classId },
        include: { user: true },
        orderBy: { user: { name: "asc" } },
      })
    : [];

  const existingAttendance = classId
    ? await db.attendance.findMany({
        where: { classId, date: new Date(date) },
      })
    : [];
  const existingMap: Record<string, string> = {};
  for (const a of existingAttendance) existingMap[a.studentId] = a.status;

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.attendance.takeAttendance}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.attendance.selectClassDate}</p>

      <form method="get" className="mt-5 flex flex-wrap items-end gap-4">
        <div>
          <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
            {t.classes.title}
          </label>
          <select
            name="classId"
            defaultValue={classId}
            className="mt-1.5 rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.academicYear}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
            {t.common.date}
          </label>
          <input
            type="date"
            name="date"
            defaultValue={date}
            className="mt-1.5 rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
          />
        </div>
        <button
          type="submit"
          className="rounded-md border border-navy/20 px-4 py-2 font-body text-sm font-medium text-navy hover:border-navy/40"
        >
          {t.common.search}
        </button>
      </form>

      {!classes.length ? (
        <p className="mt-6 font-body text-sm text-ink/50">
          {t.dashboard.noClassesAssigned}
        </p>
      ) : (
        <div className="mt-6">
          <AttendanceForm
            t={t}
            classId={classId}
            date={date}
            students={students.map((s) => ({
              id: s.id,
              name: s.user.name,
              admissionNo: s.admissionNo,
            }))}
            existing={existingMap}
          />
        </div>
      )}
    </div>
  );
}
