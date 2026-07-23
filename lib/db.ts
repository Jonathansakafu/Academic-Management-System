import { PrismaClient } from "@prisma/client";

// Kuepuka kuunda multiple Prisma Client instances wakati wa development
// (Next.js hot-reload huweza kuunda instances nyingi bila hii)

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
