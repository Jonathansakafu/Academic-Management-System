import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentAttendancePage() {
  const { t, locale } = getDictionary();
  const student = await getCurrentStudent();

  const records = student
    ? await db.attendance.findMany({
        where: { studentId: student.id },
        orderBy: { date: "desc" },
        take: 60,
      })
    : [];

  const total = records.length;
  const present = records.filter((r) => r.status === "PRESENT").length;
  const rate = total > 0 ? Math.round((present / total) * 100) : null;

  const statusLabel: Record<string, string> = {
    PRESENT: t.attendance.present,
    ABSENT: t.attendance.absent,
    LATE: t.attendance.late,
    EXCUSED: t.attendance.excused,
  };
  const statusClass: Record<string, string> = {
    PRESENT: "bg-green-100 text-green-800",
    ABSENT: "bg-red-100 text-red-800",
    LATE: "bg-amber-100 text-amber-800",
    EXCUSED: "bg-blue-100 text-blue-800",
  };

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.attendance.title}</h1>

      <div className="mt-4 inline-block rounded-lg border border-ink/10 bg-white p-5">
        <p className="font-body text-xs uppercase tracking-wide text-ink/50">
          {t.attendance.rate}
        </p>
        <p className="mt-1 font-display text-3xl text-navy">
          {rate !== null ? `${rate}%` : "—"}
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.date}</th>
              <th className="px-5 py-3">{t.common.status}</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">
                  {r.date.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 font-body text-xs font-medium ${statusClass[r.status]}`}
                  >
                    {statusLabel[r.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!records.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.attendance.noRecords}</p>
        )}
      </div>
    </div>
  );
}
