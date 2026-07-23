import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import ResultsForm from "./results-form";

export default async function TeacherResultsPage({
  searchParams,
}: {
  searchParams: { examId?: string; classSubject?: string };
}) {
  const { t } = getDictionary();
  const teacher = await getCurrentTeacher();
  const exams = await db.exam.findMany({ orderBy: { id: "desc" } });

  const options = (teacher?.classSubjects ?? []).map((cs) => ({
    value: `${cs.classId}::${cs.subjectId}`,
    label: `${cs.subject.name} — ${cs.class.name}`,
  }));

  const examId = searchParams.examId ?? exams[0]?.id ?? "";
  const classSubject = searchParams.classSubject ?? options[0]?.value ?? "";
  const [classId, subjectId] = classSubject.split("::");

  let students: { id: string; name: string; marks: string; grade: string; remarks: string }[] = [];
  if (classId && subjectId && examId) {
    const classStudents = await db.student.findMany({
      where: { classId },
      include: { user: true },
      orderBy: { user: { name: "asc" } },
    });
    const existingResults = await db.examResult.findMany({
      where: { examId, subjectId, studentId: { in: classStudents.map((s) => s.id) } },
    });
    const resultMap = new Map(existingResults.map((r) => [r.studentId, r]));
    students = classStudents.map((s) => {
      const r = resultMap.get(s.id);
      return {
        id: s.id,
        name: s.user.name,
        marks: r ? String(r.marks) : "",
        grade: r?.grade ?? "",
        remarks: r?.remarks ?? "",
      };
    });
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.exams.enterResults}</h1>

      <form method="get" className="mt-5 flex flex-wrap items-end gap-4">
        <div>
          <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
            {t.exams.examName}
          </label>
          <select
            name="examId"
            defaultValue={examId}
            className="mt-1.5 rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
          >
            {exams.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name} ({e.term})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60">
            {t.classes.title}
          </label>
          <select
            name="classSubject"
            defaultValue={classSubject}
            className="mt-1.5 rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="rounded-md border border-navy/20 px-4 py-2 font-body text-sm font-medium text-navy hover:border-navy/40"
        >
          {t.common.search}
        </button>
      </form>

      {!exams.length || !options.length ? (
        <p className="mt-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
      ) : (
        <div className="mt-6">
          <ResultsForm
            t={t}
            examId={examId}
            classId={classId}
            subjectId={subjectId}
            students={students}
          />
        </div>
      )}
    </div>
  );
}
