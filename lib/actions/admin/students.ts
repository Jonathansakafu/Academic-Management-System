"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { safeDelete } from "./safe-delete";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const StudentSchema = z.object({
  name: z.string().trim().min(2, "Name is too short"),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  phone: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  admissionNo: z.string().trim().min(1, "Admission number is required"),
  classId: z.preprocess(emptyToUndefined, z.string().optional()),
  guardianName: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  guardianPhone: z.preprocess(emptyToUndefined, z.string().trim().optional()),
  dateOfBirth: z.preprocess(emptyToUndefined, z.string().optional()),
});

export async function createStudent(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = StudentSchema.safeParse(Object.fromEntries(formData));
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

  const { name, email, phone, admissionNo, classId, guardianName, guardianPhone, dateOfBirth } =
    parsed.data;

  const [emailTaken, admissionTaken] = await Promise.all([
    db.user.findUnique({ where: { email } }),
    db.student.findUnique({ where: { admissionNo } }),
  ]);
  if (emailTaken) {
    return { error: "This email is already registered.", fieldErrors: { email: "Already in use" } };
  }
  if (admissionTaken) {
    return {
      error: "This admission number is already in use.",
      fieldErrors: { admissionNo: "Already in use" },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.user.create({
    data: {
      name,
      email,
      phone,
      passwordHash,
      role: "STUDENT",
      student: {
        create: {
          admissionNo,
          classId,
          guardianName,
          guardianPhone,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        },
      },
    },
  });

  revalidatePath("/admin/students");
  redirect("/admin/students");
}

export async function updateStudent(
  studentId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = StudentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const password = String(formData.get("password") ?? "");

  const { name, email, phone, admissionNo, classId, guardianName, guardianPhone, dateOfBirth } =
    parsed.data;

  const student = await db.student.findUnique({ where: { id: studentId } });
  if (!student) return { error: "Student not found." };

  const [emailTaken, admissionTaken] = await Promise.all([
    db.user.findFirst({ where: { email, NOT: { id: student.userId } } }),
    db.student.findFirst({ where: { admissionNo, NOT: { id: studentId } } }),
  ]);
  if (emailTaken) {
    return { error: "This email is already registered.", fieldErrors: { email: "Already in use" } };
  }
  if (admissionTaken) {
    return {
      error: "This admission number is already in use.",
      fieldErrors: { admissionNo: "Already in use" },
    };
  }

  await db.user.update({
    where: { id: student.userId },
    data: {
      name,
      email,
      phone,
      ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
      student: {
        update: {
          admissionNo,
          classId: classId ?? null,
          guardianName,
          guardianPhone,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        },
      },
    },
  });

  revalidatePath("/admin/students");
  redirect("/admin/students");
}

export async function deleteStudent(studentId: string): Promise<void> {
  const student = await db.student.findUnique({ where: { id: studentId } });
  if (!student) return;
  await safeDelete("/admin/students", () =>
    db.user.delete({ where: { id: student.userId } })
  );
}

function collectErrors(parsed: {
  success: false;
  error: z.ZodError;
}): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}
