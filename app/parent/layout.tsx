import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import PortalShell from "@/components/portal-shell";

export default async function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const { locale, t } = getDictionary();

  const navItems = [
    { href: "/parent/dashboard", label: t.parentNav.dashboard },
    { href: "/guide", label: t.parentNav.guide },
  ];

  return (
    <PortalShell
      portalLabel={t.portals.PARENT}
      navItems={navItems}
      userName={session?.user.name ?? ""}
      locale={locale}
      t={t}
    >
      {children}
    </PortalShell>
  );
}
