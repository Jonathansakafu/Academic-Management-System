import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import SimpleBarChart from "@/components/admin/simple-bar-chart";

async function getSummary() {
  const [students, teachers, classes, pendingFees] = await Promise.all([
    db.student.count(),
    db.teacher.count(),
    db.class.count(),
    db.fee.count({ where: { status: { in: ["UNPAID", "PARTIAL"] } } }),
  ]);
  return { students, teachers, classes, pendingFees };
}

async function getAttendanceTrend() {
  const days: { label: string; value: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - i);
    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const [present, total] = await Promise.all([
      db.attendance.count({
        where: { date: { gte: date, lt: nextDate }, status: "PRESENT" },
      }),
      db.attendance.count({ where: { date: { gte: date, lt: nextDate } } }),
    ]);

    days.push({
      label: date.toLocaleDateString("en-GB", { weekday: "short" }),
      value: total > 0 ? Math.round((present / total) * 100) : 0,
    });
  }
  return days;
}

async function getFeeBreakdown(t: ReturnType<typeof getDictionary>["t"]) {
  const [paid, partial, unpaid] = await Promise.all([
    db.fee.count({ where: { status: "PAID" } }),
    db.fee.count({ where: { status: "PARTIAL" } }),
    db.fee.count({ where: { status: "UNPAID" } }),
  ]);
  return [
    { label: t.fees.statusPaid, value: paid },
    { label: t.fees.statusPartial, value: partial },
    { label: t.fees.statusUnpaid, value: unpaid },
  ];
}

export default async function AdminDashboard() {
  const { t } = getDictionary();
  const [summary, attendanceTrend, feeBreakdown] = await Promise.all([
    getSummary(),
    getAttendanceTrend(),
    getFeeBreakdown(t),
  ]);

  const cards = [
    { label: t.dashboard.students, value: summary.students, href: "/admin/students" },
    { label: t.dashboard.teachers, value: summary.teachers, href: "/admin/teachers" },
    { label: t.dashboard.classes, value: summary.classes, href: "/admin/classes" },
    { label: t.dashboard.pendingFees, value: summary.pendingFees, href: "/admin/fees" },
  ];

  return (
    <div>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-lg border border-ink/10 bg-white p-6 transition hover:border-gold/50"
          >
            <p className="font-body text-xs uppercase tracking-wide text-ink/50">
              {c.label}
            </p>
            <p className="mt-2 font-display text-4xl text-navy">{c.value}</p>
          </Link>
        ))}
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white p-6">
          <p className="font-display text-lg text-navy">
            {t.dashboard.attendanceTrend}
          </p>
          <div className="mt-4">
            <SimpleBarChart data={attendanceTrend} color="#1B2A4A" unit="%" />
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-6">
          <p className="font-display text-lg text-navy">
            {t.dashboard.feeBreakdown}
          </p>
          <div className="mt-4">
            <SimpleBarChart data={feeBreakdown} color="#C9A227" />
          </div>
        </div>
      </section>
    </div>
  );
}
