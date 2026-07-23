import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function getCurrentTeacher() {
  const session = await auth();
  const userId = session?.user.id as string;
  return db.teacher.findUnique({
    where: { userId },
    include: {
      classSubjects: { include: { class: true, subject: true } },
    },
  });
}
