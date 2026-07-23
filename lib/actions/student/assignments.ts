"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentStudent } from "@/lib/student";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

const SubmitSchema = z.object({
  fileUrl: z.string().trim().url("Must be a valid URL"),
});

export async function submitAssignment(
  assignmentId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const student = await getCurrentStudent();
  if (!student) return { error: "Not authorized." };

  const parsed = SubmitSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      error: "Please provide a valid link.",
      fieldErrors: { fileUrl: parsed.error.issues[0]?.message ?? "Invalid" },
    };
  }

  const assignment = await db.assignment.findUnique({ where: { id: assignmentId } });
  if (!assignment || assignment.classId !== student.classId) {
    return { error: "Assignment not found." };
  }

  await db.assignmentSubmission.upsert({
    where: { assignmentId_studentId: { assignmentId, studentId: student.id } },
    update: { fileUrl: parsed.data.fileUrl, submittedAt: new Date() },
    create: { assignmentId, studentId: student.id, fileUrl: parsed.data.fileUrl },
  });

  revalidatePath("/student/assignments");
  return {};
}
