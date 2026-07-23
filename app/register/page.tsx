import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import LanguageSwitcher from "@/lib/i18n/language-switcher";
import ChatbotWidget from "@/components/chatbot/chatbot-widget";
import RegisterForm from "./register-form";

export default async function RegisterPage() {
  const { t, locale } = getDictionary();
  const classes = await db.class.findMany({
    orderBy: [{ academicYear: "desc" }, { name: "asc" }],
    select: { id: true, name: true, stream: true, academicYear: true },
  });

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-cream">
      <section className="relative hidden lg:flex flex-col justify-between bg-navy text-cream p-12 overflow-hidden">
        <div className="absolute inset-0 bg-ledger-lines opacity-[0.15] pointer-events-none" />

        <Link href="/" className="relative flex items-center gap-3">
          <div className="h-11 w-11 rounded-full border border-gold/60 flex items-center justify-center font-display text-gold text-lg">
            AMS
          </div>
          <span className="font-body text-sm tracking-[0.2em] uppercase text-cream/70">
            {t.nav.brand}
          </span>
        </Link>

        <div className="relative max-w-md">
          <p className="font-display text-4xl leading-tight">
            {t.auth.registerBrandTitle}
          </p>
          <div className="mt-6 h-px w-16 bg-gold" />
          <p className="mt-6 font-body text-cream/70 text-sm leading-relaxed">
            {t.auth.registerBrandBody}
          </p>
        </div>

        <p className="relative font-body text-xs text-cream/40">
          © {new Date().getFullYear()} {t.nav.brand}
        </p>
      </section>

      <section className="flex items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center justify-between gap-3">
            <Link href="/" className="flex min-w-0 items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/30 font-display text-navy">
                AMS
              </div>
              <span className="hidden truncate font-body text-xs tracking-[0.2em] uppercase text-ink/60 sm:inline">
                {t.nav.brand}
              </span>
            </Link>
            <div className="shrink-0">
              <LanguageSwitcher locale={locale} />
            </div>
          </div>

          <h1 className="font-display text-3xl text-navy">{t.auth.registerTitle}</h1>
          <p className="mt-2 font-body text-sm text-ink/60">{t.auth.registerSubtitle}</p>

          <RegisterForm t={t} classes={classes} />
        </div>
      </section>

      <ChatbotWidget locale={locale} />
    </main>
  );
}
