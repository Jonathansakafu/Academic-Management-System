"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { safeDelete } from "../admin/safe-delete";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
};

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const AssignmentSchema = z.object({
  title: z.string().trim().min(2, "Title is required"),
  description: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  classSubject: z.string().min(1, "Choose a class and subject"),
  dueDate: z.string().min(1, "Required"),
  fileUrl: z.preprocess(emptyToUndefined, z.string().trim().url("Must be a valid URL").optional()),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createAssignment(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const teacher = await getCurrentTeacher();
  if (!teacher) return { error: "Not authorized." };

  const parsed = AssignmentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { title, description, classSubject, dueDate, fileUrl } = parsed.data;
  const [classId, subjectId] = classSubject.split("::");

  const allowed = teacher.classSubjects.some(
    (cs) => cs.classId === classId && cs.subjectId === subjectId
  );
  if (!allowed) return { error: "You are not assigned to this class/subject." };

  await db.assignment.create({
    data: { title, description, classId, subjectId, teacherId: teacher.id, dueDate: new Date(dueDate), fileUrl },
  });

  revalidatePath("/teacher/assignments");
  redirect("/teacher/assignments");
}

export async function deleteAssignment(assignmentId: string): Promise<void> {
  await safeDelete("/teacher/assignments", () =>
    db.assignment.delete({ where: { id: assignmentId } })
  );
}

export async function gradeSubmissions(
  assignmentId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const entries = Array.from(formData.entries());
  const grades = new Map<string, string>();
  const feedbacks = new Map<string, string>();

  for (const [key, value] of entries) {
    if (typeof value !== "string") continue;
    if (key.startsWith("grade_")) grades.set(key.replace("grade_", ""), value);
    if (key.startsWith("feedback_")) feedbacks.set(key.replace("feedback_", ""), value);
  }

  const submissionIds = new Set([...grades.keys(), ...feedbacks.keys()]);
  await db.$transaction(
    Array.from(submissionIds).map((id) =>
      db.assignmentSubmission.update({
        where: { id },
        data: {
          grade: grades.get(id) || null,
          feedback: feedbacks.get(id) || null,
        },
      })
    )
  );

  revalidatePath(`/teacher/assignments/${assignmentId}`);
  return { success: true };
}
