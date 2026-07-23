import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function StudentDashboard() {
  const session = await auth();
  const userId = session?.user.id as string;
  const { t } = getDictionary();

  const student = await db.student.findUnique({
    where: { userId },
    include: { class: true },
  });

  const items = [
    { label: t.studentNav.attendance, href: "/student/attendance" },
    { label: t.studentNav.notes, href: "/student/notes" },
    { label: t.studentNav.assignments, href: "/student/assignments" },
    { label: t.studentNav.results, href: "/student/results" },
    { label: t.studentNav.timetable, href: "/student/timetable" },
    { label: t.studentNav.fees, href: "/student/fees" },
    { label: t.studentNav.announcements, href: "/student/announcements" },
  ];

  return (
    <div>
      <p className="font-body text-sm text-ink/60">
        {student?.class?.name ?? t.dashboard.notAssignedClass}
      </p>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="rounded-lg border border-ink/10 bg-white p-5 transition hover:border-gold/50"
          >
            <p className="font-display text-lg text-navy">{item.label}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
