import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateSubject } from "@/lib/actions/admin/subjects";
import SubjectForm from "../../subject-form";

export default async function EditSubjectPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const subject = await db.subject.findUnique({ where: { id: params.id } });
  if (!subject) notFound();

  const boundAction = updateSubject.bind(null, subject.id);

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{subject.name}</h1>
      <div className="mt-6">
        <SubjectForm
          t={t}
          action={boundAction}
          mode="edit"
          initial={{ name: subject.name, code: subject.code }}
        />
      </div>
    </div>
  );
}
