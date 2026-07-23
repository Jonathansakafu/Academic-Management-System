"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const TeacherSchema = z.object({
  name: z.string().trim().min(2, "Name is too short"),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  phone: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  staffNo: z.string().trim().min(1, "Staff number is required"),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createTeacher(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = TeacherSchema.safeParse(Object.fromEntries(formData));
  const password = String(formData.get("password") ?? "");

  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  if (password.length < 6) {
    return {
      error: "Please fix the errors below.",
      fieldErrors: { password: "Password must be at least 6 characters" },
    };
  }

  const { name, email, phone, staffNo } = parsed.data;

  const [emailTaken, staffTaken] = await Promise.all([
    db.user.findUnique({ where: { email } }),
    db.teacher.findUnique({ where: { staffNo } }),
  ]);
  if (emailTaken) {
    return { error: "This email is already registered.", fieldErrors: { email: "Already in use" } };
  }
  if (staffTaken) {
    return {
      error: "This staff number is already in use.",
      fieldErrors: { staffNo: "Already in use" },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await db.user.create({
    data: {
      name,
      email,
      phone,
      passwordHash,
      role: "TEACHER",
      teacher: { create: { staffNo, phone } },
    },
  });

  revalidatePath("/admin/teachers");
  redirect("/admin/teachers");
}

export async function updateTeacher(
  teacherId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = TeacherSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const password = String(formData.get("password") ?? "");
  const { name, email, phone, staffNo } = parsed.data;

  const teacher = await db.teacher.findUnique({ where: { id: teacherId } });
  if (!teacher) return { error: "Teacher not found." };

  const [emailTaken, staffTaken] = await Promise.all([
    db.user.findFirst({ where: { email, NOT: { id: teacher.userId } } }),
    db.teacher.findFirst({ where: { staffNo, NOT: { id: teacherId } } }),
  ]);
  if (emailTaken) {
    return { error: "This email is already registered.", fieldErrors: { email: "Already in use" } };
  }
  if (staffTaken) {
    return {
      error: "This staff number is already in use.",
      fieldErrors: { staffNo: "Already in use" },
    };
  }

  await db.user.update({
    where: { id: teacher.userId },
    data: {
      name,
      email,
      phone,
      ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
      teacher: { update: { staffNo, phone } },
    },
  });

  revalidatePath("/admin/teachers");
  redirect("/admin/teachers");
}

export async function deleteTeacher(teacherId: string): Promise<void> {
  const teacher = await db.teacher.findUnique({ where: { id: teacherId } });
  if (!teacher) return;
  await safeDelete("/admin/teachers", () =>
    db.user.delete({ where: { id: teacher.userId } })
  );
}
