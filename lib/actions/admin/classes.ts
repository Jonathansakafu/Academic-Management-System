"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const ClassSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  stream: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  academicYear: z.string().trim().min(4, "Academic year is required"),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createClass(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = ClassSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { name, stream, academicYear } = parsed.data;

  const existing = await db.class.findUnique({
    where: { name_academicYear: { name, academicYear } },
  });
  if (existing) {
    return {
      error: "A class with this name already exists for this academic year.",
      fieldErrors: { name: "Already exists" },
    };
  }

  await db.class.create({ data: { name, stream, academicYear } });
  revalidatePath("/admin/classes");
  redirect("/admin/classes");
}

export async function updateClass(
  classId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = ClassSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { name, stream, academicYear } = parsed.data;

  const existing = await db.class.findFirst({
    where: { name, academicYear, NOT: { id: classId } },
  });
  if (existing) {
    return {
      error: "A class with this name already exists for this academic year.",
      fieldErrors: { name: "Already exists" },
    };
  }

  await db.class.update({ where: { id: classId }, data: { name, stream, academicYear } });
  revalidatePath("/admin/classes");
  redirect("/admin/classes");
}

export async function deleteClass(classId: string): Promise<void> {
  await safeDelete("/admin/classes", () => db.class.delete({ where: { id: classId } }));
}

const AssignSchema = z.object({
  classId: z.string().min(1),
  subjectId: z.string().min(1, "Choose a subject"),
  teacherId: z.string().min(1, "Choose a teacher"),
});

export async function assignSubjectTeacher(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = AssignSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { classId, subjectId, teacherId } = parsed.data;

  await db.classSubjectTeacher.upsert({
    where: { classId_subjectId: { classId, subjectId } },
    update: { teacherId },
    create: { classId, subjectId, teacherId },
  });

  revalidatePath(`/admin/classes/${classId}/edit`);
  return {};
}

export async function removeSubjectTeacher(
  classSubjectTeacherId: string,
  classId: string
): Promise<void> {
  await safeDelete(`/admin/classes/${classId}/edit`, () =>
    db.classSubjectTeacher.delete({ where: { id: classSubjectTeacherId } })
  );
}
