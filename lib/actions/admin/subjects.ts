"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const SubjectSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  code: z.string().trim().min(1, "Code is required").toUpperCase(),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createSubject(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = SubjectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { name, code } = parsed.data;

  const existing = await db.subject.findUnique({ where: { code } });
  if (existing) {
    return { error: "This code is already in use.", fieldErrors: { code: "Already in use" } };
  }

  await db.subject.create({ data: { name, code } });
  revalidatePath("/admin/subjects");
  redirect("/admin/subjects");
}

export async function updateSubject(
  subjectId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = SubjectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { name, code } = parsed.data;

  const existing = await db.subject.findFirst({ where: { code, NOT: { id: subjectId } } });
  if (existing) {
    return { error: "This code is already in use.", fieldErrors: { code: "Already in use" } };
  }

  await db.subject.update({ where: { id: subjectId }, data: { name, code } });
  revalidatePath("/admin/subjects");
  redirect("/admin/subjects");
}

export async function deleteSubject(subjectId: string): Promise<void> {
  await safeDelete("/admin/subjects", () => db.subject.delete({ where: { id: subjectId } }));
}
