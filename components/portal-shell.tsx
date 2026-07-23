import Link from "next/link";
import { signOut } from "@/lib/auth";
import LanguageSwitcher from "@/lib/i18n/language-switcher";
import type { Locale } from "@/lib/i18n/config";
import ChatbotWidget from "@/components/chatbot/chatbot-widget";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export type NavItem = { href: string; label: string };

export default function PortalShell({
  portalLabel,
  navItems,
  userName,
  locale,
  t,
  children,
}: {
  portalLabel: string;
  navItems: NavItem[];
  userName: string;
  locale: Locale;
  t: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream lg:flex">
      <aside className="border-b border-navy-dark/40 bg-navy text-cream lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
        <Link href="/" className="flex items-center gap-3 px-6 py-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 font-display text-sm text-gold">
            AMS
          </div>
          <span className="font-body text-xs uppercase tracking-[0.15em] text-cream/70">
            {portalLabel}
          </span>
        </Link>
        <nav className="flex flex-wrap gap-1 px-3 pb-4 lg:flex-col lg:pb-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 font-body text-sm text-cream/70 transition hover:bg-white/10 hover:text-cream"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="min-h-screen flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-6 py-4 sm:px-8">
          <p className="font-body text-sm text-ink/60">
            {t.common.welcome}, {userName}
          </p>
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button className="font-body text-sm text-ink/60 hover:text-navy">
                {t.common.logout}
              </button>
            </form>
          </div>
        </header>
        <main className="p-6 sm:p-8">{children}</main>
      </div>

      <ChatbotWidget locale={locale} />
    </div>
  );
}
