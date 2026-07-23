import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createTeacher } from "@/lib/actions/admin/teachers";
import TeacherForm from "../teacher-form";

export default function NewTeacherPage() {
  const { t } = getDictionary();
  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.teachers.addNew}</h1>
      <div className="mt-6">
        <TeacherForm t={t} action={createTeacher} mode="create" />
      </div>
    </div>
  );
}
