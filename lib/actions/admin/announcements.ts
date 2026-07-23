"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import type { FormState } from "./students";
import { safeDelete } from "./safe-delete";

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

const AnnouncementSchema = z.object({
  title: z.string().trim().min(2, "Title is required"),
  body: z.string().trim().min(2, "Message is required"),
  targetRole: z.preprocess(
    emptyToUndefined,
    z.enum(["ADMIN", "TEACHER", "STUDENT", "PARENT"]).optional()
  ),
  classId: z.preprocess(emptyToUndefined, z.string().trim().optional()),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createAnnouncement(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = AnnouncementSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const session = await auth();
  const postedById = session?.user.id;
  if (!postedById) return { error: "Not authenticated." };

  const { title, body, targetRole, classId } = parsed.data;

  await db.announcement.create({
    data: {
      title,
      body,
      targetRole: targetRole ?? null,
      classId: classId || null,
      postedById,
    },
  });

  revalidatePath("/admin/announcements");
  redirect("/admin/announcements");
}

export async function deleteAnnouncement(announcementId: string): Promise<void> {
  await safeDelete("/admin/announcements", () =>
    db.announcement.delete({ where: { id: announcementId } })
  );
}
