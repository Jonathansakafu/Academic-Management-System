"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const FeeSchema = z.object({
  studentId: z.string().min(1, "Choose a student"),
  term: z.string().trim().min(1, "Required"),
  academicYear: z.string().trim().min(4, "Required"),
  amountDue: z.coerce.number().min(0, "Must be 0 or more"),
  dueDate: z.string().min(1, "Required"),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

function computeStatus(amountDue: number, amountPaid: number): "PAID" | "PARTIAL" | "UNPAID" {
  if (amountPaid <= 0) return "UNPAID";
  if (amountPaid >= amountDue) return "PAID";
  return "PARTIAL";
}

export async function createFee(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = FeeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { studentId, term, academicYear, amountDue, dueDate } = parsed.data;

  const existing = await db.fee.findUnique({
    where: { studentId_term_academicYear: { studentId, term, academicYear } },
  });
  if (existing) {
    return {
      error: "A fee record already exists for this student, term and year.",
      fieldErrors: { term: "Already exists" },
    };
  }

  await db.fee.create({
    data: { studentId, term, academicYear, amountDue, dueDate: new Date(dueDate) },
  });
  revalidatePath("/admin/fees");
  redirect("/admin/fees");
}

export async function updateFee(
  feeId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = FeeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { term, academicYear, amountDue, dueDate } = parsed.data;

  const fee = await db.fee.findUnique({ where: { id: feeId } });
  if (!fee) return { error: "Fee record not found." };

  await db.fee.update({
    where: { id: feeId },
    data: {
      term,
      academicYear,
      amountDue,
      dueDate: new Date(dueDate),
      status: computeStatus(amountDue, fee.amountPaid),
    },
  });
  revalidatePath("/admin/fees");
  redirect(`/admin/fees/${feeId}/edit`);
}

export async function deleteFee(feeId: string): Promise<void> {
  await safeDelete("/admin/fees", () => db.fee.delete({ where: { id: feeId } }));
}

const PaymentSchema = z.object({
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  method: z.string().trim().min(1, "Required"),
  referenceNo: z.preprocess(emptyToUndefined, z.string().trim().optional()),
});

export async function recordPayment(
  feeId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = PaymentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const fee = await db.fee.findUnique({ where: { id: feeId } });
  if (!fee) return { error: "Fee record not found." };

  const { amount, method, referenceNo } = parsed.data;
  const newAmountPaid = fee.amountPaid + amount;

  await db.$transaction([
    db.feePayment.create({ data: { feeId, amount, method, referenceNo } }),
    db.fee.update({
      where: { id: feeId },
      data: { amountPaid: newAmountPaid, status: computeStatus(fee.amountDue, newAmountPaid) },
    }),
  ]);

  revalidatePath(`/admin/fees/${feeId}/edit`);
  revalidatePath("/admin/fees");
  return {};
}
