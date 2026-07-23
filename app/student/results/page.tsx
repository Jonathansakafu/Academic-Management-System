import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentResultsPage() {
  const { t } = getDictionary();
  const student = await getCurrentStudent();

  const results = student
    ? await db.examResult.findMany({
        where: { studentId: student.id },
        include: { exam: true, subject: true },
        orderBy: [{ examId: "desc" }, { subject: { name: "asc" } }],
      })
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.results.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.results.subtitle}</p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.exams.examName}</th>
              <th className="px-5 py-3">{t.subjects.title}</th>
              <th className="px-5 py-3">{t.exams.marks}</th>
              <th className="px-5 py-3">{t.exams.grade}</th>
              <th className="px-5 py-3">{t.exams.remarks}</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">
                  {r.exam.name} ({r.exam.term})
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{r.subject.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{r.marks}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{r.grade ?? "—"}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{r.remarks ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!results.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.results.noResults}</p>
        )}
      </div>
    </div>
  );
}
