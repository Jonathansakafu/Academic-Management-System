import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import SubmissionsForm from "./submissions-form";

export default async function AssignmentSubmissionsPage({
  params,
}: {
  params: { id: string };
}) {
  const { t, locale } = getDictionary();
  const assignment = await db.assignment.findUnique({
    where: { id: params.id },
    include: {
      subject: true,
      class: true,
      submissions: { include: { student: { include: { user: true } } }, orderBy: { submittedAt: "desc" } },
    },
  });
  if (!assignment) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{assignment.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">
        {assignment.subject.name} — {assignment.class.name}
      </p>

      <div className="mt-6">
        <SubmissionsForm
          t={t}
          assignmentId={assignment.id}
          submissions={assignment.submissions.map((s) => ({
            id: s.id,
            studentName: s.student.user.name,
            fileUrl: s.fileUrl,
            submittedAt: s.submittedAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB"),
            grade: s.grade,
            feedback: s.feedback,
          }))}
        />
      </div>
    </div>
  );
}
