import { DEFAULT_LOCALE, type Locale } from "./types";

const LOCALE_STORAGE_KEY = "ajundev:locale:v1";

export function parseLocale(candidate: unknown): Locale | null {
  if (candidate === "id" || candidate === "en") {
    return candidate;
  }
  if (typeof candidate === "string") {
    const normalized = candidate.trim().toLowerCase();
    if (normalized === "id" || normalized === "en") {
      return normalized;
    }
  }
  return null;
}

export function readLocaleFromUrl(): Locale | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    return parseLocale(params.get("lang"));
  } catch {
    return null;
  }
}

export function writeLocaleToUrl(locale: Locale): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", locale);
    window.history.replaceState(null, "", url.toString());
  } catch {
    // Ignore history API errors in restricted environments.
  }
}

export function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return parseLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistLocale(locale: Locale): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore quota or privacy storage restrictions.
  }
}

export function resolveInitialLocale(): Locale {
  return readLocaleFromUrl() ?? readStoredLocale() ?? DEFAULT_LOCALE;
}
