import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import PortalShell from "@/components/portal-shell";

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const { locale, t } = getDictionary();

  const navItems = [
    { href: "/student/dashboard", label: t.studentNav.dashboard },
    { href: "/student/attendance", label: t.studentNav.attendance },
    { href: "/student/notes", label: t.studentNav.notes },
    { href: "/student/assignments", label: t.studentNav.assignments },
    { href: "/student/results", label: t.studentNav.results },
    { href: "/student/timetable", label: t.studentNav.timetable },
    { href: "/student/fees", label: t.studentNav.fees },
    { href: "/student/announcements", label: t.studentNav.announcements },
    { href: "/guide", label: t.studentNav.guide },
  ];

  return (
    <PortalShell
      portalLabel={t.portals.STUDENT}
      navItems={navItems}
      userName={session?.user.name ?? ""}
      locale={locale}
      t={t}
    >
      {children}
    </PortalShell>
  );
}
