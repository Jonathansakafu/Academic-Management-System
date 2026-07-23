import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createStudent } from "@/lib/actions/admin/students";
import StudentForm from "../student-form";

export default async function NewStudentPage() {
  const { t } = getDictionary();
  const classes = await db.class.findMany({
    orderBy: [{ academicYear: "desc" }, { name: "asc" }],
    select: { id: true, name: true, academicYear: true },
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.students.addNew}</h1>
      <div className="mt-6">
        <StudentForm t={t} classes={classes} action={createStudent} mode="create" />
      </div>
    </div>
  );
}
