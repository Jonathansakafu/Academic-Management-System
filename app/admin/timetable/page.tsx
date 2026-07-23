import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteTimetableSlot } from "@/lib/actions/admin/timetable";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";

export default async function TimetablePage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const slots = await db.timetable.findMany({
    include: { class: true, subject: true, teacher: { include: { user: true } } },
    orderBy: [{ classId: "asc" }, { dayOfWeek: "asc" }, { startTime: "asc" }],
  });
  const days = t.timetable.days as unknown as Record<string, string>;

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-navy">{t.timetable.title}</h1>
          <p className="mt-1 font-body text-sm text-ink/60">{t.timetable.subtitle}</p>
        </div>
        <Link
          href="/admin/timetable/new"
          className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream hover:bg-navy-light"
        >
          {t.timetable.addNew}
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.classes.title}</th>
              <th className="px-5 py-3">{t.timetable.day}</th>
              <th className="px-5 py-3">{t.common.date}</th>
              <th className="px-5 py-3">{t.subjects.title}</th>
              <th className="px-5 py-3">{t.teachers.title}</th>
              <th className="px-5 py-3">{t.timetable.room}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{slot.class.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {days[String(slot.dayOfWeek)]}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.startTime}–{slot.endTime}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.subject.name}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.teacher.user.name}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {slot.room ?? "—"}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/timetable/${slot.id}/edit`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.common.edit}
                    </Link>
                    <DeleteButton
                      action={deleteTimetableSlot.bind(null, slot.id)}
                      confirmMessage={t.timetable.deleteConfirm}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!slots.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
