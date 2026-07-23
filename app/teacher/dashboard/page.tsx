import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function TeacherDashboard() {
  const session = await auth();
  const userId = session?.user.id as string;
  const { t } = getDictionary();

  const teacher = await db.teacher.findUnique({
    where: { userId },
    include: {
      classSubjects: { include: { class: true, subject: true } },
    },
  });

  return (
    <section>
      <h2 className="font-display text-xl text-navy">
        {t.dashboard.yourClasses}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {teacher?.classSubjects.map((cs) => (
          <div
            key={cs.id}
            className="rounded-lg border border-ink/10 bg-white p-5"
          >
            <p className="font-display text-lg text-navy">
              {cs.subject.name}
            </p>
            <p className="font-body text-sm text-ink/60">{cs.class.name}</p>
          </div>
        ))}
        {!teacher?.classSubjects.length && (
          <p className="font-body text-sm text-ink/50">
            {t.dashboard.noClassesAssigned}
          </p>
        )}
      </div>
    </section>
  );
}
