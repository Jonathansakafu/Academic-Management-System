import Link from "next/link";
import { auth } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getGuideContent } from "@/lib/i18n/guide-content";
import LanguageSwitcher from "@/lib/i18n/language-switcher";
import ChatbotWidget from "@/components/chatbot/chatbot-widget";

const DASHBOARD_BY_ROLE: Record<string, string> = {
  ADMIN: "/admin/dashboard",
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
  PARENT: "/parent/dashboard",
};

export default async function GuidePage() {
  const session = await auth();
  const { t, locale } = getDictionary();
  const guide = getGuideContent(locale);
  const backHref = session?.user
    ? DASHBOARD_BY_ROLE[session.user.role] ?? "/"
    : "/";

  return (
    <main className="min-h-screen bg-cream">
      <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/30 font-display text-navy">
            AMS
          </div>
          <span className="hidden truncate font-body text-xs uppercase tracking-[0.2em] text-ink/60 sm:inline">
            {t.nav.brand}
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-4">
          <LanguageSwitcher locale={locale} />
          <Link
            href={backHref}
            className="font-body text-sm font-medium text-navy hover:text-gold"
          >
            {t.common.back}
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h1 className="font-display text-3xl text-navy sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 font-body text-base leading-relaxed text-ink/70">{guide.intro}</p>

        <div className="mt-10 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl text-navy">{section.heading}</h2>
              <ul className="mt-3 space-y-2">
                {section.body.map((line, i) => (
                  <li
                    key={i}
                    className="font-body text-sm leading-relaxed text-ink/70"
                  >
                    <span className="mr-2 text-gold">—</span>
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>

      <ChatbotWidget locale={locale} />
    </main>
  );
}
