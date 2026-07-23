import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteParent } from "@/lib/actions/admin/parents";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";
import ParentForm from "./parent-form";

export default async function ParentsPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const parents = await db.parent.findMany({
    include: { user: true, children: { include: { student: { include: { user: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <h1 className="font-display text-2xl text-navy">{t.parents.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.parents.subtitle}</p>

      <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5">
        <ParentForm t={t} />
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.common.name}</th>
              <th className="px-5 py-3">{t.common.email}</th>
              <th className="px-5 py-3">{t.parents.children}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {parents.map((p) => (
              <tr key={p.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{p.user.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{p.user.email}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {p.children.length
                    ? p.children.map((c) => c.student.user.name).join(", ")
                    : t.parents.noChildren}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/parents/${p.id}/edit`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.parents.linkChild}
                    </Link>
                    <DeleteButton
                      action={deleteParent.bind(null, p.id)}
                      confirmMessage={t.parents.deleteConfirm}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!parents.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
