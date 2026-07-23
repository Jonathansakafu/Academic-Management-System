import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import PortalShell from "@/components/portal-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const { locale, t } = getDictionary();

  const navItems = [
    { href: "/admin/dashboard", label: t.adminNav.dashboard },
    { href: "/admin/students", label: t.adminNav.students },
    { href: "/admin/teachers", label: t.adminNav.teachers },
    { href: "/admin/classes", label: t.adminNav.classes },
    { href: "/admin/subjects", label: t.adminNav.subjects },
    { href: "/admin/timetable", label: t.adminNav.timetable },
    { href: "/admin/fees", label: t.adminNav.fees },
    { href: "/admin/announcements", label: t.adminNav.announcements },
    { href: "/admin/exams", label: t.adminNav.exams },
    { href: "/admin/parents", label: t.adminNav.parents },
    { href: "/guide", label: t.adminNav.guide },
  ];

  return (
    <PortalShell
      portalLabel={t.portals.ADMIN}
      navItems={navItems}
      userName={session?.user.name ?? ""}
      locale={locale}
      t={t}
    >
      {children}
    </PortalShell>
  );
}
