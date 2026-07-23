import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentNotesPage() {
  const { t, locale } = getDictionary();
  const student = await getCurrentStudent();

  const notes = student?.classId
    ? await db.note.findMany({
        where: { classId: student.classId },
        include: { subject: true, teacher: { include: { user: true } } },
        orderBy: { uploadedAt: "desc" },
      })
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.notes.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.notes.subtitle}</p>

      <div className="mt-6 space-y-3">
        {notes.map((n) => (
          <div
            key={n.id}
            className="flex items-center justify-between rounded-lg border border-ink/10 bg-white p-5"
          >
            <div>
              <p className="font-display text-base text-navy">{n.title}</p>
              <p className="mt-1 font-body text-xs text-ink/50">
                {n.subject.name} — {n.teacher.user.name} · {t.notes.uploadedOn}:{" "}
                {n.uploadedAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
              </p>
            </div>
            <a
              href={n.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="font-body text-xs font-medium text-navy hover:text-gold"
            >
              {t.notes.open}
            </a>
          </div>
        ))}
        {!notes.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
