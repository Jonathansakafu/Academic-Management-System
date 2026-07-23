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

const ParentSchema = z.object({
  name: z.string().trim().min(2, "Name is too short"),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  phone: z.preprocess(emptyToUndefined, z.string().trim().optional()),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createParent(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = ParentSchema.safeParse(Object.fromEntries(formData));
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
  const { name, email, phone } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "This email is already registered.", fieldErrors: { email: "Already in use" } };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await db.user.create({
    data: {
      name,
      email,
      phone,
      passwordHash,
      role: "PARENT",
      parent: { create: {} },
    },
  });

  revalidatePath("/admin/parents");
  redirect("/admin/parents");
}

export async function deleteParent(parentId: string): Promise<void> {
  const parent = await db.parent.findUnique({ where: { id: parentId } });
  if (!parent) return;
  await safeDelete("/admin/parents", () =>
    db.user.delete({ where: { id: parent.userId } })
  );
}

const LinkSchema = z.object({
  parentId: z.string().min(1),
  studentId: z.string().min(1, "Choose a student"),
});

export async function linkChild(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = LinkSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { parentId, studentId } = parsed.data;

  await db.parentStudent.upsert({
    where: { parentId_studentId: { parentId, studentId } },
    update: {},
    create: { parentId, studentId },
  });

  revalidatePath(`/admin/parents/${parentId}/edit`);
  return {};
}

export async function unlinkChild(
  parentStudentId: string,
  parentId: string
): Promise<void> {
  await safeDelete(`/admin/parents/${parentId}/edit`, () =>
    db.parentStudent.delete({ where: { id: parentStudentId } })
  );
}
