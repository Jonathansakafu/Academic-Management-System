import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentTimetablePage() {
  const { t } = getDictionary();
  const student = await getCurrentStudent();
  const days = t.timetable.days as unknown as Record<string, string>;

  const slots = student?.classId
    ? await db.timetable.findMany({
        where: { classId: student.classId },
        include: { subject: true, teacher: { include: { user: true } } },
        orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
      })
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.timetable.title}</h1>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.timetable.day}</th>
              <th className="px-5 py-3">{t.common.date}</th>
              <th className="px-5 py-3">{t.subjects.title}</th>
              <th className="px-5 py-3">{t.teachers.title}</th>
              <th className="px-5 py-3">{t.timetable.room}</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">
                  {days[String(slot.dayOfWeek)]}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.startTime}–{slot.endTime}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{slot.subject.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.teacher.user.name}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{slot.room ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!slots.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
