import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteAnnouncement } from "@/lib/actions/admin/announcements";
import { DeleteButton } from "@/components/admin/delete-button";
import AnnouncementForm from "./announcement-form";

export default async function AnnouncementsPage() {
  const { t, locale } = getDictionary();
  const [announcements, classes] = await Promise.all([
    db.announcement.findMany({
      include: { postedBy: true, class: true },
      orderBy: { createdAt: "desc" },
    }),
    db.class.findMany({ orderBy: { name: "asc" } }),
  ]);

  const roleLabel: Record<string, string> = {
    ADMIN: t.roles.ADMIN,
    TEACHER: t.roles.TEACHER,
    STUDENT: t.roles.STUDENT,
    PARENT: t.roles.PARENT,
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-2xl text-navy">{t.announcements.title}</h1>
        <p className="mt-1 font-body text-sm text-ink/60">{t.announcements.subtitle}</p>
        <div className="mt-6">
          <AnnouncementForm
            t={t}
            classes={classes.map((c) => ({ id: c.id, label: `${c.name} — ${c.academicYear}` }))}
          />
        </div>
      </div>

      <div className="space-y-3">
        {announcements.map((a) => (
          <div key={a.id} className="rounded-lg border border-ink/10 bg-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-base text-navy">{a.title}</p>
                <p className="mt-1 font-body text-sm text-ink/60">{a.body}</p>
                <p className="mt-2 font-body text-[11px] text-ink/40">
                  {t.announcements.postedBy}: {a.postedBy.name} ·{" "}
                  {a.createdAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")} ·{" "}
                  {a.targetRole ? roleLabel[a.targetRole] : t.announcements.audienceAll}
                  {a.class ? ` · ${a.class.name}` : ""}
                </p>
              </div>
              <DeleteButton
                action={deleteAnnouncement.bind(null, a.id)}
                confirmMessage={t.announcements.deleteConfirm}
                label={t.common.delete}
              />
            </div>
          </div>
        ))}
        {!announcements.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
