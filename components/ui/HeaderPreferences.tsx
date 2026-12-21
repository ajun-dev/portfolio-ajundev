"use client";

import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useTheme } from "@/lib/theme/ThemeProvider";

interface HeaderPreferencesProps {
  readonly compact?: boolean;
}

export function HeaderPreferences({ compact = false }: HeaderPreferencesProps) {
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="inline-flex items-center gap-2">
      {/* Crisp ID | EN Segmented Language Switcher (zero flag emojis) */}
      <div
        role="group"
        aria-label={t.common.languageGroupLabel}
        className="inline-flex items-center rounded-lg border border-border-subtle bg-surface p-0.5"
      >
        <button
          type="button"
          onClick={() => setLocale("id")}
          aria-pressed={locale === "id"}
          aria-label={t.common.switchToId}
          className={`inline-flex items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors ${
            compact ? "min-h-[36px] min-w-[36px] px-2" : "min-h-[38px] min-w-[38px] px-2.5"
          } ${
            locale === "id"
              ? "bg-brand text-on-brand"
              : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          }`}
        >
          ID
        </button>
        <button
          type="button"
          onClick={() => setLocale("en")}
          aria-pressed={locale === "en"}
          aria-label={t.common.switchToEn}
          className={`inline-flex items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors ${
            compact ? "min-h-[36px] min-w-[36px] px-2" : "min-h-[38px] min-w-[38px] px-2.5"
          } ${
            locale === "en"
              ? "bg-brand text-on-brand"
              : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
          }`}
        >
          EN
        </button>
      </div>

      {/* Minimal SVG Sun / Moon Theme Toggle Button (zero emojis) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        aria-label={isDark ? t.common.switchToLightMode : t.common.switchToDarkMode}
        title={isDark ? t.common.lightModeLabel : t.common.darkModeLabel}
        className={`inline-flex items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink transition-colors hover:border-brand-border hover:bg-surface-subtle hover:text-brand-text ${
          compact ? "h-10 w-10" : "h-11 w-11"
        }`}
      >
        {isDark ? (
          <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
        ) : (
          <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
