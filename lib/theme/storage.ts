import type { Theme } from "./types";

const THEME_STORAGE_KEY = "ajundev:theme:v1";

export function parseTheme(candidate: unknown): Theme | null {
  if (candidate === "light" || candidate === "dark") {
    return candidate;
  }
  if (typeof candidate === "string") {
    const normalized = candidate.trim().toLowerCase();
    if (normalized === "light" || normalized === "dark") {
      return normalized;
    }
  }
  return null;
}

export function readStoredTheme(): Theme | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return parseTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistTheme(theme: Theme): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage restrictions.
  }
}

export function getSystemTheme(): Theme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function resolveInitialTheme(): Theme {
  return readStoredTheme() ?? getSystemTheme();
}
