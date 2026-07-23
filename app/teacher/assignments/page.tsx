import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteAssignment } from "@/lib/actions/teacher/assignments";
import { DeleteButton } from "@/components/admin/delete-button";
import AssignmentForm from "./assignment-form";

export default async function TeacherAssignmentsPage() {
  const { t, locale } = getDictionary();
  const teacher = await getCurrentTeacher();

  const assignments = teacher
    ? await db.assignment.findMany({
        where: { teacherId: teacher.id },
        include: { subject: true, class: true, _count: { select: { submissions: true } } },
        orderBy: { createdAt: "desc" },
      })
    : [];

  const options = (teacher?.classSubjects ?? []).map((cs) => ({
    value: `${cs.classId}::${cs.subjectId}`,
    label: `${cs.subject.name} — ${cs.class.name}`,
  }));

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.assignments.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.assignments.subtitle}</p>

      {options.length > 0 && (
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5">
          <AssignmentForm t={t} options={options} />
        </div>
      )}

      <div className="mt-6 space-y-3">
        {assignments.map((a) => (
          <div key={a.id} className="rounded-lg border border-ink/10 bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-base text-navy">{a.title}</p>
                <p className="mt-1 font-body text-xs text-ink/50">
                  {a.subject.name} — {a.class.name} · {t.assignments.dueDate}:{" "}
                  {a.dueDate.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
                </p>
                {a.description && (
                  <p className="mt-2 font-body text-sm text-ink/60">{a.description}</p>
                )}
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href={`/teacher/assignments/${a.id}`}
                  className="font-body text-xs font-medium text-navy hover:text-gold"
                >
                  {t.assignments.viewSubmissions} ({a._count.submissions})
                </Link>
                <DeleteButton
                  action={deleteAssignment.bind(null, a.id)}
                  confirmMessage={t.assignments.deleteConfirm}
                  label={t.common.delete}
                />
              </div>
            </div>
          </div>
        ))}
        {!assignments.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
