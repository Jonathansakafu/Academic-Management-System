import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteFee } from "@/lib/actions/admin/fees";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";

export default async function FeesPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const fees = await db.fee.findMany({
    include: { student: { include: { user: true } } },
    orderBy: { dueDate: "desc" },
  });

  const statusLabel: Record<string, string> = {
    PAID: t.fees.statusPaid,
    PARTIAL: t.fees.statusPartial,
    UNPAID: t.fees.statusUnpaid,
  };
  const statusClass: Record<string, string> = {
    PAID: "bg-green-100 text-green-800",
    PARTIAL: "bg-amber-100 text-amber-800",
    UNPAID: "bg-red-100 text-red-800",
  };

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-navy">{t.fees.title}</h1>
          <p className="mt-1 font-body text-sm text-ink/60">{t.fees.subtitle}</p>
        </div>
        <Link
          href="/admin/fees/new"
          className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream hover:bg-navy-light"
        >
          {t.fees.addNew}
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.students.title}</th>
              <th className="px-5 py-3">{t.fees.term}</th>
              <th className="px-5 py-3">{t.fees.amountDue}</th>
              <th className="px-5 py-3">{t.fees.amountPaid}</th>
              <th className="px-5 py-3">{t.fees.balance}</th>
              <th className="px-5 py-3">{t.common.status}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((f) => (
              <tr key={f.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">
                  {f.student.user.name}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {f.term} · {f.academicYear}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {f.amountDue.toLocaleString()}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {f.amountPaid.toLocaleString()}
                </td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {(f.amountDue - f.amountPaid).toLocaleString()}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 font-body text-xs font-medium ${statusClass[f.status]}`}
                  >
                    {statusLabel[f.status]}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/fees/${f.id}/edit`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.common.edit}
                    </Link>
                    <DeleteButton
                      action={deleteFee.bind(null, f.id)}
                      confirmMessage={t.common.confirmDelete}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!fees.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
