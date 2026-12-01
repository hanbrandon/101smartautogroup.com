import { en, type Dictionary } from "./dictionaries/en";
import { kr } from "./dictionaries/kr";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  kr,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export type { Dictionary };
export * from "./config";
