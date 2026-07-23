import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function ParentDashboard() {
  const session = await auth();
  const userId = session?.user.id as string;
  const { t, locale } = getDictionary();

  const parent = await db.parent.findUnique({
    where: { userId },
    include: {
      children: {
        include: {
          student: {
            include: {
              user: true,
              class: true,
              fees: { orderBy: { dueDate: "desc" }, take: 1 },
              examResults: {
                include: { exam: true, subject: true },
                orderBy: { id: "desc" },
                take: 5,
              },
              attendance: { orderBy: { date: "desc" }, take: 30 },
            },
          },
        },
      },
    },
  });

  const announcements = await db.announcement.findMany({
    where: { OR: [{ targetRole: null }, { targetRole: "PARENT" }] },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { postedBy: true },
  });

  const feeStatusLabel: Record<string, string> = {
    PAID: t.fees.statusPaid,
    PARTIAL: t.fees.statusPartial,
    UNPAID: t.fees.statusUnpaid,
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display text-xl text-navy">{t.parents.children}</h2>

        {!parent?.children.length && (
          <p className="mt-3 font-body text-sm text-ink/50">
            {t.parents.noChildren}
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {parent?.children.map(({ student }) => {
            const total = student.attendance.length;
            const present = student.attendance.filter(
              (a) => a.status === "PRESENT"
            ).length;
            const rate = total > 0 ? Math.round((present / total) * 100) : null;
            const fee = student.fees[0];
            const balance = fee ? fee.amountDue - fee.amountPaid : null;

            return (
              <div
                key={student.id}
                className="rounded-lg border border-ink/10 bg-white p-6"
              >
                <p className="font-display text-lg text-navy">
                  {student.user.name}
                </p>
                <p className="font-body text-xs text-ink/50">
                  {student.class?.name ?? t.dashboard.notAssignedClass} ·{" "}
                  {student.admissionNo}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-cream p-3">
                    <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                      {t.attendance.rate}
                    </p>
                    <p className="font-display text-xl text-navy">
                      {rate !== null ? `${rate}%` : "—"}
                    </p>
                  </div>
                  <div className="rounded-md bg-cream p-3">
                    <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                      {t.fees.balance}
                    </p>
                    <p className="font-display text-xl text-navy">
                      {balance !== null ? balance.toLocaleString() : "—"}
                    </p>
                    {fee && (
                      <p className="font-body text-[11px] text-ink/50">
                        {feeStatusLabel[fee.status]}
                      </p>
                    )}
                  </div>
                </div>

                {student.examResults.length > 0 && (
                  <div className="mt-4">
                    <p className="font-body text-[11px] uppercase tracking-wide text-ink/50">
                      {t.results.title}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {student.examResults.map((r) => (
                        <li
                          key={r.id}
                          className="flex items-center justify-between font-body text-xs text-ink/70"
                        >
                          <span>
                            {r.subject.name} — {r.exam.name}
                          </span>
                          <span className="font-medium text-navy">
                            {r.marks}
                            {r.grade ? ` (${r.grade})` : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">
          {t.announcements.title}
        </h2>
        <div className="mt-4 space-y-3">
          {announcements.map((a) => (
            <div
              key={a.id}
              className="rounded-lg border border-ink/10 bg-white p-5"
            >
              <p className="font-display text-base text-navy">{a.title}</p>
              <p className="mt-1 font-body text-sm text-ink/60">{a.body}</p>
              <p className="mt-2 font-body text-[11px] text-ink/40">
                {t.announcements.postedBy}: {a.postedBy.name} ·{" "}
                {a.createdAt.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB")}
              </p>
            </div>
          ))}
          {!announcements.length && (
            <p className="font-body text-sm text-ink/50">{t.common.noResults}</p>
          )}
        </div>
      </section>
    </div>
  );
}
