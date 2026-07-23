import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentFeesPage() {
  const { t, locale } = getDictionary();
  const student = await getCurrentStudent();

  const fees = student
    ? await db.fee.findMany({
        where: { studentId: student.id },
        include: { payments: { orderBy: { paymentDate: "desc" } } },
        orderBy: { dueDate: "desc" },
      })
    : [];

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
      <h1 className="font-display text-2xl text-navy">{t.fees.title}</h1>

      <div className="mt-6 space-y-4">
        {fees.map((f) => (
          <div key={f.id} className="rounded-lg border border-ink/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-base text-navy">
                {f.term} — {f.academicYear}
              </p>
              <span
                className={`rounded-full px-2.5 py-1 font-body text-xs font-medium ${statusClass[f.status]}`}
              >
                {statusLabel[f.status]}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-md bg-cream p-3">
                <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                  {t.fees.amountDue}
                </p>
                <p className="font-display text-lg text-navy">
                  {f.amountDue.toLocaleString()}
                </p>
              </div>
              <div className="rounded-md bg-cream p-3">
                <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                  {t.fees.amountPaid}
                </p>
                <p className="font-display text-lg text-navy">
                  {f.amountPaid.toLocaleString()}
                </p>
              </div>
              <div className="rounded-md bg-cream p-3">
                <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                  {t.fees.balance}
                </p>
                <p className="font-display text-lg text-navy">
                  {(f.amountDue - f.amountPaid).toLocaleString()}
                </p>
              </div>
            </div>

            {f.payments.length > 0 && (
              <div className="mt-4">
                <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                  {t.fees.history}
                </p>
                <ul className="mt-2 space-y-1">
                  {f.payments.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between font-body text-xs text-ink/70"
                    >
                      <span>
                        {p.method}
                        {p.referenceNo ? ` · ${p.referenceNo}` : ""}
                      </span>
                      <span>
                        {p.amount.toLocaleString()} ·{" "}
                        {p.paymentDate.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
        {!fees.length && (
          <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
