import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteNote } from "@/lib/actions/teacher/notes";
import { DeleteButton } from "@/components/admin/delete-button";
import NoteForm from "./note-form";

export default async function TeacherNotesPage() {
  const { t, locale } = getDictionary();
  const teacher = await getCurrentTeacher();

  const notes = teacher
    ? await db.note.findMany({
        where: { teacherId: teacher.id },
        include: { subject: true, class: true },
        orderBy: { uploadedAt: "desc" },
      })
    : [];

  const options = (teacher?.classSubjects ?? []).map((cs) => ({
    value: `${cs.classId}::${cs.subjectId}`,
    label: `${cs.subject.name} — ${cs.class.name}`,
  }));

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.notes.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.notes.subtitle}</p>

      {options.length > 0 && (
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5">
          <NoteForm t={t} options={options} />
        </div>
      )}

      <div className="mt-6 space-y-3">
        {notes.map((n) => (
          <div key={n.id} className="flex items-center justify-between rounded-lg border border-ink/10 bg-white p-5">
            <div>
              <p className="font-display text-base text-navy">{n.title}</p>
              <p className="mt-1 font-body text-xs text-ink/50">
                {n.subject.name} — {n.class.name} · {t.notes.uploadedOn}:{" "}
                {n.uploadedAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={n.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="font-body text-xs font-medium text-navy hover:text-gold"
              >
                {t.notes.open}
              </a>
              <DeleteButton
                action={deleteNote.bind(null, n.id)}
                confirmMessage={t.notes.deleteConfirm}
                label={t.common.delete}
              />
            </div>
          </div>
        ))}
        {!notes.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
