"use server";

import { AttendanceStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";

export type FormState = { error?: string; success?: boolean };

const VALID_STATUSES = new Set(Object.values(AttendanceStatus));

export async function saveAttendance(
  classId: string,
  date: string,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const teacher = await getCurrentTeacher();
  if (!teacher) return { error: "Not authorized." };

  const allowed = teacher.classSubjects.some((cs) => cs.classId === classId);
  if (!allowed) return { error: "You are not assigned to this class." };

  const dateObj = new Date(date);
  const entries = Array.from(formData.entries()).filter(
    (entry): entry is [string, string] =>
      entry[0].startsWith("status_") && typeof entry[1] === "string"
  );

  await db.$transaction(
    entries
      .filter(([, value]) => VALID_STATUSES.has(value as AttendanceStatus))
      .map(([key, value]) => {
        const studentId = key.replace("status_", "");
        const status = value as AttendanceStatus;
        return db.attendance.upsert({
          where: { studentId_date: { studentId, date: dateObj } },
          update: { status, markedById: teacher.id },
          create: { studentId, classId, date: dateObj, status, markedById: teacher.id },
        });
      })
  );

  revalidatePath("/teacher/attendance");
  return { success: true };
}
