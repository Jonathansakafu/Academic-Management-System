"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentTeacher } from "@/lib/teacher";
import { safeDelete } from "../admin/safe-delete";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

const NoteSchema = z.object({
  title: z.string().trim().min(2, "Title is required"),
  classSubject: z.string().min(1, "Choose a class and subject"),
  fileUrl: z.string().trim().url("Must be a valid URL"),
});

function collectErrors(parsed: { success: false; error: z.ZodError }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function createNote(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const teacher = await getCurrentTeacher();
  if (!teacher) return { error: "Not authorized." };

  const parsed = NoteSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Please fix the errors below.", fieldErrors: collectErrors(parsed) };
  }
  const { title, classSubject, fileUrl } = parsed.data;
  const [classId, subjectId] = classSubject.split("::");

  const allowed = teacher.classSubjects.some(
    (cs) => cs.classId === classId && cs.subjectId === subjectId
  );
  if (!allowed) return { error: "You are not assigned to this class/subject." };

  await db.note.create({
    data: { title, classId, subjectId, teacherId: teacher.id, fileUrl },
  });

  revalidatePath("/teacher/notes");
  redirect("/teacher/notes");
}

export async function deleteNote(noteId: string): Promise<void> {
  await safeDelete("/teacher/notes", () => db.note.delete({ where: { id: noteId } }));
}
