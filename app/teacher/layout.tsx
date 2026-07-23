import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import PortalShell from "@/components/portal-shell";

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const { locale, t } = getDictionary();

  const navItems = [
    { href: "/teacher/dashboard", label: t.teacherNav.dashboard },
    { href: "/teacher/attendance", label: t.teacherNav.attendance },
    { href: "/teacher/assignments", label: t.teacherNav.assignments },
    { href: "/teacher/notes", label: t.teacherNav.notes },
    { href: "/teacher/results", label: t.teacherNav.results },
    { href: "/teacher/timetable", label: t.teacherNav.timetable },
    { href: "/guide", label: t.teacherNav.guide },
  ];

  return (
    <PortalShell
      portalLabel={t.portals.TEACHER}
      navItems={navItems}
      userName={session?.user.name ?? ""}
      locale={locale}
      t={t}
    >
      {children}
    </PortalShell>
  );
}
