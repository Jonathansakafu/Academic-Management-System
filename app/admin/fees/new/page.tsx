import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createFee } from "@/lib/actions/admin/fees";
import FeeForm from "../fee-form";

export default async function NewFeePage() {
  const { t } = getDictionary();
  const students = await db.student.findMany({
    include: { user: true, class: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.fees.addNew}</h1>
      <div className="mt-6">
        <FeeForm
          t={t}
          action={createFee}
          mode="create"
          students={students.map((s) => ({
            id: s.id,
            label: `${s.user.name} — ${s.admissionNo}${s.class ? ` (${s.class.name})` : ""}`,
          }))}
        />
      </div>
    </div>
  );
}
