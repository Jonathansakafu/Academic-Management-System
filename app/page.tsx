import Link from "next/link";
import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import LanguageSwitcher from "@/lib/i18n/language-switcher";
import ChatbotWidget from "@/components/chatbot/chatbot-widget";

const DASHBOARD_BY_ROLE: Record<string, string> = {
  ADMIN: "/admin/dashboard",
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
  PARENT: "/parent/dashboard",
};

export default async function Home() {
  const session = await auth();
  const { t, locale } = getDictionary();
  const role = session?.user?.role;
  const dashboardHref = role ? DASHBOARD_BY_ROLE[role] : undefined;

  const features = [
    { ...t.home.features.attendance, mark: "A" },
    { ...t.home.features.assignments, mark: "B" },
    { ...t.home.features.results, mark: "C" },
    { ...t.home.features.timetable, mark: "D" },
    { ...t.home.features.fees, mark: "E" },
    { ...t.home.features.announcements, mark: "F" },
  ];

  return (
    <main className="min-h-screen bg-cream">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/30 font-display text-navy">
            AMS
          </div>
          <span className="hidden truncate font-body text-xs tracking-[0.2em] uppercase text-ink/60 sm:inline">
            {t.nav.brand}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            href="/guide"
            className="hidden font-body text-sm font-medium text-ink/70 hover:text-navy sm:inline"
          >
            {t.nav.guide}
          </Link>
          <LanguageSwitcher locale={locale} />
          {session?.user ? (
            <Link
              href={dashboardHref ?? "/login"}
              className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream transition hover:bg-navy-light sm:px-5"
            >
              {t.nav.dashboard}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="font-body text-sm font-medium text-ink/70 hover:text-navy"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-navy px-4 py-2.5 font-body text-sm font-medium text-cream transition hover:bg-navy-light sm:px-5"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pb-20 pt-10 sm:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-ledger-lines opacity-[0.1]" />

        <div className="max-w-2xl">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-gold">
            {t.home.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-navy sm:text-5xl">
            {t.home.title}
          </h1>
          <p className="mt-6 font-body text-base leading-relaxed text-ink/70">
            {t.home.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {session?.user ? (
              <Link
                href={dashboardHref ?? "/login"}
                className="rounded-md bg-navy px-6 py-3 font-body text-sm font-medium text-cream transition hover:bg-navy-light"
              >
                {t.home.ctaDashboard}
              </Link>
            ) : (
              <>
                <Link
                  href="/register"
                  className="rounded-md bg-navy px-6 py-3 font-body text-sm font-medium text-cream transition hover:bg-navy-light"
                >
                  {t.home.ctaRegister}
                </Link>
                <Link
                  href="/login"
                  className="rounded-md border border-navy/20 px-6 py-3 font-body text-sm font-medium text-navy transition hover:border-navy/40"
                >
                  {t.home.ctaLogin}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="vipengele" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 max-w-xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">
            {t.home.featuresTitle}
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-ink/60">
            {t.home.featuresSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border border-ink/10 bg-white p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 font-display text-sm text-gold">
                {f.mark}
              </div>
              <p className="mt-4 font-display text-lg text-navy">{f.title}</p>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink/60">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-14 text-center">
          <h2 className="font-display text-2xl text-cream sm:text-3xl">
            {t.home.ctaBandTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-sm text-cream/70">
            {t.home.ctaBandSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="rounded-md bg-gold px-6 py-3 font-body text-sm font-medium text-navy-dark transition hover:bg-gold-light"
            >
              {t.home.ctaRegister}
            </Link>
            <Link
              href="/login"
              className="rounded-md border border-cream/30 px-6 py-3 font-body text-sm font-medium text-cream transition hover:border-cream/60"
            >
              {t.nav.login}
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-8">
        <p className="font-body text-xs text-ink/40">
          © {new Date().getFullYear()} {t.home.footer}
        </p>
      </footer>

      <ChatbotWidget locale={locale} />
    </main>
  );
}
