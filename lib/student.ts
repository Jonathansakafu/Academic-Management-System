import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function getCurrentStudent() {
  const session = await auth();
  const userId = session?.user.id as string;
  return db.student.findUnique({
    where: { userId },
    include: { class: true },
  });
}
