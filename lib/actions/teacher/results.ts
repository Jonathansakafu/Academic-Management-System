"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";

export type FormState = { error?: string; success?: boolean };

export async function saveResults(
  examId: string,
  classId: string,
  subjectId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const teacher = await getCurrentTeacher();
  if (!teacher) return { error: "Not authorized." };

  const allowed = teacher.classSubjects.some(
    (cs) => cs.classId === classId && cs.subjectId === subjectId
  );
  if (!allowed) return { error: "You are not assigned to this class/subject." };

  const studentIds = new Set<string>();
  for (const key of formData.keys()) {
    if (key.startsWith("marks_")) studentIds.add(key.replace("marks_", ""));
  }

  const operations = Array.from(studentIds).flatMap((studentId) => {
    const marksRaw = formData.get(`marks_${studentId}`);
    if (!marksRaw || marksRaw === "") return [];
    const marks = Number(marksRaw);
    if (Number.isNaN(marks)) return [];
    const grade = String(formData.get(`grade_${studentId}`) ?? "") || null;
    const remarks = String(formData.get(`remarks_${studentId}`) ?? "") || null;

    return [
      db.examResult.upsert({
        where: { examId_studentId_subjectId: { examId, studentId, subjectId } },
        update: { marks, grade, remarks },
        create: { examId, studentId, subjectId, marks, grade, remarks },
      }),
    ];
  });

  await db.$transaction(operations);
  revalidatePath("/teacher/results");
  return { success: true };
}
