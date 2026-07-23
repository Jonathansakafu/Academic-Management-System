"use client";

import { useState } from "react";
import type { Locale } from "./config";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [switching, setSwitching] = useState(false);

  function setLocale(next: Locale) {
    if (next === locale) return;
    document.cookie = `locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
    setSwitching(true);
    // A full reload guarantees the new cookie is read on the next request;
    // router.refresh() alone does not reliably re-run server components
    // with the updated cookie value in all cases.
    window.location.reload();
  }

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-ink/15 bg-white p-0.5 font-body text-xs"
      aria-label="Language switcher"
    >
      {(["en", "sw"] as const).map((code) => (
        <button
          key={code}
          type="button"
          disabled={switching}
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`rounded-full px-2.5 py-1 font-medium uppercase tracking-wide transition ${
            locale === code
              ? "bg-navy text-cream"
              : "text-ink/50 hover:text-navy"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
