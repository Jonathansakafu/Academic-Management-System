import { cookies } from "next/headers";
import { en } from "./dictionaries/en";
import { sw } from "./dictionaries/sw";
import { Locale, LOCALE_COOKIE, defaultLocale } from "./config";

const dictionaries = { en, sw };

export function getLocale(): Locale {
  const store = cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return value === "sw" ? "sw" : defaultLocale;
}

export function getDictionary() {
  const locale = getLocale();
  return { locale, t: dictionaries[locale] };
}
