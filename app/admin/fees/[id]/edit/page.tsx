import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateFee, recordPayment } from "@/lib/actions/admin/fees";
import FeeForm from "../../fee-form";
import PaymentForm from "../../payment-form";

export default async function EditFeePage({
  params,
}: {
  params: { id: string };
}) {
  const { t, locale } = getDictionary();
  const fee = await db.fee.findUnique({
    where: { id: params.id },
    include: {
      student: { include: { user: true } },
      payments: { orderBy: { paymentDate: "desc" } },
    },
  });
  if (!fee) notFound();

  const boundUpdate = updateFee.bind(null, fee.id);
  const boundPayment = recordPayment.bind(null, fee.id);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-2xl text-navy">{fee.student.user.name}</h1>
        <div className="mt-6">
          <FeeForm
            t={t}
            action={boundUpdate}
            mode="edit"
            initial={{
              studentId: fee.studentId,
              term: fee.term,
              academicYear: fee.academicYear,
              amountDue: fee.amountDue,
              dueDate: fee.dueDate.toISOString().slice(0, 10),
            }}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-navy">{t.fees.recordPayment}</h2>
        <div className="mt-4 rounded-lg border border-ink/10 bg-white p-5">
          <PaymentForm t={t} action={boundPayment} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-navy">{t.fees.history}</h2>
        <div className="mt-4 space-y-2">
          {fee.payments.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-md border border-ink/10 bg-white px-4 py-3 font-body text-sm"
            >
              <span className="text-ink">
                {p.amount.toLocaleString()} · {p.method}
                {p.referenceNo ? ` · ${p.referenceNo}` : ""}
              </span>
              <span className="text-ink/50">
                {p.paymentDate.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
              </span>
            </div>
          ))}
          {!fee.payments.length && (
            <p className="font-body text-sm text-ink/50">{t.fees.noPayments}</p>
          )}
        </div>
      </div>
    </div>
  );
}
