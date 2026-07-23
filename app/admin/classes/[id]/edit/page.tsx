import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateClass, removeSubjectTeacher } from "@/lib/actions/admin/classes";
import { DeleteButton } from "@/components/admin/delete-button";
import ClassForm from "../../class-form";
import AssignForm from "../../assign-form";

export default async function EditClassPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const [klass, subjects, teachers] = await Promise.all([
    db.class.findUnique({
      where: { id: params.id },
      include: {
        classSubjects: { include: { subject: true, teacher: { include: { user: true } } } },
      },
    }),
    db.subject.findMany({ orderBy: { name: "asc" } }),
    db.teacher.findMany({ include: { user: true }, orderBy: { staffNo: "asc" } }),
  ]);

  if (!klass) notFound();

  const boundAction = updateClass.bind(null, klass.id);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-2xl text-navy">{klass.name}</h1>
        <div className="mt-6">
          <ClassForm
            t={t}
            action={boundAction}
            mode="edit"
            initial={{ name: klass.name, stream: klass.stream, academicYear: klass.academicYear }}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-navy">
          {t.classes.assignSubjectTeacher}
        </h2>
        <div className="mt-4 rounded-lg border border-ink/10 bg-white p-5">
          <AssignForm
            t={t}
            classId={klass.id}
            subjects={subjects}
            teachers={teachers.map((tc) => ({ id: tc.id, name: tc.user.name }))}
          />
        </div>

        <div className="mt-4 space-y-2">
          {klass.classSubjects.map((cs) => (
            <div
              key={cs.id}
              className="flex items-center justify-between rounded-md border border-ink/10 bg-white px-4 py-3"
            >
              <p className="font-body text-sm text-ink">
                {cs.subject.name} <span className="text-ink/40">—</span>{" "}
                {cs.teacher.user.name}
              </p>
              <DeleteButton
                action={removeSubjectTeacher.bind(null, cs.id, klass.id)}
                confirmMessage={t.classes.deleteConfirm}
                label={t.common.delete}
              />
            </div>
          ))}
          {!klass.classSubjects.length && (
            <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
          )}
        </div>
      </div>
    </div>
  );
}
