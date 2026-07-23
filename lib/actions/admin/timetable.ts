"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const TimetableSchema = z.object({
  classId: z.string().min(1, "Choose a class"),
  subjectId: z.string().min(1, "Choose a subject"),
  teacherId: z.string().min(1, "Choose a teacher"),
  dayOfWeek: z.coerce.number().int().min(1).max(7),
  startTime: z.string().trim().min(1, "Required"),
  endTime: z.string().trim().min(1, "Required"),
  room: z.preprocess(emptyToUndefined, z.string().trim().optional()),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createTimetableSlot(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = TimetableSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  if (parsed.data.endTime <= parsed.data.startTime) {
    return {
      error: "End time must be after start time.",
      fieldErrors: { endTime: "Must be after start time" },
    };
  }

  await db.timetable.create({ data: parsed.data });
  revalidatePath("/admin/timetable");
  redirect("/admin/timetable");
}

export async function updateTimetableSlot(
  slotId: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = TimetableSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  if (parsed.data.endTime <= parsed.data.startTime) {
    return {
      error: "End time must be after start time.",
      fieldErrors: { endTime: "Must be after start time" },
    };
  }

  await db.timetable.update({ where: { id: slotId }, data: parsed.data });
  revalidatePath("/admin/timetable");
  redirect("/admin/timetable");
}

export async function deleteTimetableSlot(slotId: string): Promise<void> {
  await safeDelete("/admin/timetable", () =>
    db.timetable.delete({ where: { id: slotId } })
  );
}
