import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

/**
 * Runs a delete operation; if it fails because the row is still referenced
 * elsewhere (FK restrict violation), redirects back with ?error=blocked
 * instead of letting the request crash with an unhandled Prisma error.
 */
export async function safeDelete(path: string, fn: () => Promise<unknown>) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2003") {
      redirect(`${path}?error=blocked`);
    }
    throw e;
  }
  revalidatePath(path);
}
