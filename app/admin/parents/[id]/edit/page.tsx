import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { unlinkChild } from "@/lib/actions/admin/parents";
import { DeleteButton } from "@/components/admin/delete-button";
import LinkChildForm from "../../link-child-form";

export default async function EditParentPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const [parent, students] = await Promise.all([
    db.parent.findUnique({
      where: { id: params.id },
      include: {
        user: true,
        children: { include: { student: { include: { user: true, class: true } } } },
      },
    }),
    db.student.findMany({ include: { user: true, class: true }, orderBy: { createdAt: "desc" } }),
  ]);
  if (!parent) notFound();

  const linkedIds = new Set(parent.children.map((c) => c.studentId));
  const availableStudents = students.filter((s) => !linkedIds.has(s.id));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl text-navy">{parent.user.name}</h1>
        <p className="mt-1 font-body text-sm text-ink/60">{parent.user.email}</p>
      </div>

      <div>
        <h2 className="font-display text-xl text-navy">{t.parents.linkChild}</h2>
        <div className="mt-4 rounded-lg border border-ink/10 bg-white p-5">
          <LinkChildForm
            t={t}
            parentId={parent.id}
            students={availableStudents.map((s) => ({
              id: s.id,
              label: `${s.user.name} — ${s.admissionNo}${s.class ? ` (${s.class.name})` : ""}`,
            }))}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-navy">{t.parents.children}</h2>
        <div className="mt-4 space-y-2">
          {parent.children.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-md border border-ink/10 bg-white px-4 py-3"
            >
              <p className="font-body text-sm text-ink">
                {c.student.user.name}
                {c.student.class ? ` — ${c.student.class.name}` : ""}
              </p>
              <DeleteButton
                action={unlinkChild.bind(null, c.id, parent.id)}
                confirmMessage={t.parents.deleteConfirm}
                label={t.parents.unlink}
              />
            </div>
          ))}
          {!parent.children.length && (
            <p className="font-body text-sm text-ink/50">{t.parents.noChildren}</p>
          )}
        </div>
      </div>
    </div>
  );
}
