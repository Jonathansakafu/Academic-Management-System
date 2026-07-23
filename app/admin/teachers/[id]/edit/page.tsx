import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateTeacher } from "@/lib/actions/admin/teachers";
import TeacherForm from "../../teacher-form";

export default async function EditTeacherPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const teacher = await db.teacher.findUnique({
    where: { id: params.id },
    include: { user: true },
  });
  if (!teacher) notFound();

  const boundAction = updateTeacher.bind(null, teacher.id);

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.teachers.editTitle}</h1>
      <div className="mt-6">
        <TeacherForm
          t={t}
          action={boundAction}
          mode="edit"
          initial={{
            name: teacher.user.name,
            email: teacher.user.email,
            phone: teacher.user.phone,
            staffNo: teacher.staffNo,
          }}
        />
      </div>
    </div>
  );
}
