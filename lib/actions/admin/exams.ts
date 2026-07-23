"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const ExamSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  term: z.string().trim().min(1, "Required"),
  academicYear: z.string().trim().min(4, "Required"),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createExam(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = ExamSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }

  await db.exam.create({ data: parsed.data });
  revalidatePath("/admin/exams");
  redirect("/admin/exams");
}

export async function deleteExam(examId: string): Promise<void> {
  await safeDelete("/admin/exams", () => db.exam.delete({ where: { id: examId } }));
}
