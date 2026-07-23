import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateStudent } from "@/lib/actions/admin/students";
import StudentForm from "../../student-form";

export default async function EditStudentPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const [student, classes] = await Promise.all([
    db.student.findUnique({ where: { id: params.id }, include: { user: true } }),
    db.class.findMany({
      orderBy: [{ academicYear: "desc" }, { name: "asc" }],
      select: { id: true, name: true, academicYear: true },
    }),
  ]);

  if (!student) notFound();

  const boundAction = updateStudent.bind(null, student.id);

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.students.editTitle}</h1>
      <div className="mt-6">
        <StudentForm
          t={t}
          classes={classes}
          action={boundAction}
          mode="edit"
          initial={{
            name: student.user.name,
            email: student.user.email,
            phone: student.user.phone,
            admissionNo: student.admissionNo,
            classId: student.classId,
            guardianName: student.guardianName,
            guardianPhone: student.guardianPhone,
            dateOfBirth: student.dateOfBirth
              ? student.dateOfBirth.toISOString().slice(0, 10)
              : null,
          }}
        />
      </div>
    </div>
  );
}
