import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import SubmitForm from "./submit-form";

export default async function StudentAssignmentsPage() {
  const { t, locale } = getDictionary();
  const student = await getCurrentStudent();

  const assignments = student?.classId
    ? await db.assignment.findMany({
        where: { classId: student.classId },
        include: {
          subject: true,
          submissions: { where: { studentId: student.id } },
        },
        orderBy: { dueDate: "desc" },
      })
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.assignments.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.assignments.subtitle}</p>

      <div className="mt-6 space-y-4">
        {assignments.map((a) => {
          const submission = a.submissions[0];
          return (
            <div key={a.id} className="rounded-lg border border-ink/10 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-base text-navy">{a.title}</p>
                  <p className="mt-1 font-body text-xs text-ink/50">
                    {a.subject.name} · {t.assignments.dueDate}:{" "}
                    {a.dueDate.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
                  </p>
                  {a.description && (
                    <p className="mt-2 font-body text-sm text-ink/60">{a.description}</p>
                  )}
                  {a.fileUrl && (
                    <a
                      href={a.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-body text-xs text-navy underline hover:text-gold"
                    >
                      {a.fileUrl}
                    </a>
                  )}
                </div>
                {submission ? (
                  <div className="text-right">
                    <p className="font-body text-xs text-ink/50">
                      {t.assignments.submittedOn}:{" "}
                      {submission.submittedAt.toLocaleDateString(
                        locale === "sw" ? "sw-TZ" : "en-GB"
                      )}
                    </p>
                    {submission.grade && (
                      <p className="mt-1 font-body text-sm font-medium text-navy">
                        {t.assignments.grade}: {submission.grade}
                      </p>
                    )}
                    {submission.feedback && (
                      <p className="mt-1 font-body text-xs text-ink/60">
                        {t.assignments.feedback}: {submission.feedback}
                      </p>
                    )}
                  </div>
                ) : (
                  <span className="font-body text-xs text-amber-700">
                    {t.assignments.notSubmitted}
                  </span>
                )}
              </div>

              <SubmitForm t={t} assignmentId={a.id} defaultValue={submission?.fileUrl} />
            </div>
          );
        })}
        {!assignments.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
