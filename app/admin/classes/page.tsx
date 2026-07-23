import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteClass } from "@/lib/actions/admin/classes";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";

export default async function ClassesPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const classes = await db.class.findMany({
    include: { _count: { select: { students: true } } },
    orderBy: [{ academicYear: "desc" }, { name: "asc" }],
  });

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-navy">{t.classes.title}</h1>
          <p className="mt-1 font-body text-sm text-ink/60">{t.classes.subtitle}</p>
        </div>
        <Link
          href="/admin/classes/new"
          className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream hover:bg-navy-light"
        >
          {t.classes.addNew}
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.name}</th>
              <th className="px-5 py-3">{t.classes.stream}</th>
              <th className="px-5 py-3">{t.classes.academicYear}</th>
              <th className="px-5 py-3">{t.classes.studentCount}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{c.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{c.stream ?? "—"}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{c.academicYear}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {c._count.students}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/classes/${c.id}/edit`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.common.edit}
                    </Link>
                    <DeleteButton
                      action={deleteClass.bind(null, c.id)}
                      confirmMessage={t.classes.deleteConfirm}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!classes.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
