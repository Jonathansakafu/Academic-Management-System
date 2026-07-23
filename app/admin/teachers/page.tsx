import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteTeacher } from "@/lib/actions/admin/teachers";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";

export default async function TeachersPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const teachers = await db.teacher.findMany({
    include: { user: true, classSubjects: { include: { subject: true, class: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-navy">{t.teachers.title}</h1>
          <p className="mt-1 font-body text-sm text-ink/60">{t.teachers.subtitle}</p>
        </div>
        <Link
          href="/admin/teachers/new"
          className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream hover:bg-navy-light"
        >
          {t.teachers.addNew}
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.name}</th>
              <th className="px-5 py-3">{t.teachers.staffNo}</th>
              <th className="px-5 py-3">{t.common.email}</th>
              <th className="px-5 py-3">{t.teachers.subjectsTaught}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((tc) => (
              <tr key={tc.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{tc.user.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{tc.staffNo}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{tc.user.email}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {tc.classSubjects.length
                    ? tc.classSubjects
                        .map((cs) => `${cs.subject.name} (${cs.class.name})`)
                        .join(", ")
                    : "—"}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/teachers/${tc.id}/edit`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.common.edit}
                    </Link>
                    <DeleteButton
                      action={deleteTeacher.bind(null, tc.id)}
                      confirmMessage={t.teachers.deleteConfirm}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!teachers.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
