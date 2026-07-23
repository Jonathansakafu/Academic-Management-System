import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentAnnouncementsPage() {
  const { t, locale } = getDictionary();
  const student = await getCurrentStudent();

  const announcements = await db.announcement.findMany({
    where: {
      OR: [
        { targetRole: null },
        { targetRole: "STUDENT" },
        ...(student?.classId ? [{ classId: student.classId }] : []),
      ],
    },
    include: { postedBy: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.announcements.title}</h1>

      <div className="mt-6 space-y-3">
        {announcements.map((a) => (
          <div key={a.id} className="rounded-lg border border-ink/10 bg-white p-5">
            <p className="font-display text-base text-navy">{a.title}</p>
            <p className="mt-1 font-body text-sm text-ink/60">{a.body}</p>
            <p className="mt-2 font-body text-[11px] text-ink/40">
              {t.announcements.postedBy}: {a.postedBy.name} ·{" "}
              {a.createdAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
            </p>
          </div>
        ))}
        {!announcements.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
