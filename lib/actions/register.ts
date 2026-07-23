"use server";

import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";
import { signIn } from "@/lib/auth";

export type RegisterState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

const RegisterSchema = z
  .object({
    name: z.string().trim().min(2, "NAME_TOO_SHORT"),
    email: z.string().trim().toLowerCase().email("INVALID_EMAIL"),
    phone: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v ? v : undefined)),
    password: z.string().min(6, "PASSWORD_TOO_SHORT"),
    confirmPassword: z.string(),
    classId: z.string().min(1, "CLASS_REQUIRED"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "PASSWORDS_NO_MATCH",
    path: ["confirmPassword"],
  });

function generateAdmissionNo() {
  const year = new Date().getFullYear();
  const rand = randomBytes(3).toString("hex").toUpperCase();
  return `ADM-${year}-${rand}`;
}

export async function registerStudent(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    classId: formData.get("classId"),
  };

  const parsed = RegisterSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      error: "FIX_ERRORS",
      fieldErrors,
    };
  }

  const { name, email, phone, password, classId } = parsed.data;

  const klass = await db.class.findUnique({ where: { id: classId } });
  if (!klass) {
    return {
      error: "CLASS_NOT_FOUND",
      fieldErrors: { classId: "CLASS_NOT_FOUND" },
    };
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return {
      error: "EMAIL_TAKEN",
      fieldErrors: { email: "EMAIL_TAKEN" },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await db.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          phone,
          passwordHash,
          role: "STUDENT",
        },
      });

      let attempts = 0;
      // Admission numbers are random; retry a handful of times on collision.
      while (attempts < 5) {
        try {
          await tx.student.create({
            data: {
              userId: user.id,
              admissionNo: generateAdmissionNo(),
              classId,
            },
          });
          return;
        } catch (err) {
          const isAdmissionNoConflict =
            err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002";
          if (!isAdmissionNoConflict) throw err;
          attempts += 1;
        }
      }
      throw new Error("ADMISSION_NO_EXHAUSTED");
    });
  } catch {
    return {
      error: "GENERIC_ERROR",
    };
  }

  await signIn("credentials", {
    email,
    password,
    redirectTo: "/student/dashboard",
  });

  return {};
}
