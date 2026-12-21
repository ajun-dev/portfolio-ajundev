"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DICTIONARIES } from "./dictionaries";
import {
  persistLocale,
  resolveInitialLocale,
  writeLocaleToUrl,
} from "./storage";
import {
  DEFAULT_LOCALE,
  type Locale,
  type LocalizedStringList,
  type LocalizedText,
  type TranslationDictionary,
} from "./types";

interface LanguageContextValue {
  readonly locale: Locale;
  readonly setLocale: (next: Locale) => void;
  readonly t: TranslationDictionary;
  readonly pick: (text: LocalizedText) => string;
  readonly pickList: (list: LocalizedStringList) => readonly string[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  readonly children: ReactNode;
}

function syncDocumentMetadata(locale: Locale): void {
  const dict = DICTIONARIES[locale];
  document.documentElement.lang = locale;
  document.title = dict.meta.title;

  let descMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (!descMeta) {
    descMeta = document.createElement("meta");
    descMeta.name = "description";
    document.head.appendChild(descMeta);
  }
  descMeta.content = dict.meta.description;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [announcement, setAnnouncement] = useState<string>("");

  useEffect(() => {
    const resolved = resolveInitialLocale();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocaleState(resolved);
    syncDocumentMetadata(resolved);
    persistLocale(resolved);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
    writeLocaleToUrl(next);
    syncDocumentMetadata(next);
    setAnnouncement(DICTIONARIES[next].common.switchedToAnnouncement);
  }, []);

  const pick = useCallback(
    (text: LocalizedText): string => text[locale],
    [locale],
  );

  const pickList = useCallback(
    (list: LocalizedStringList): readonly string[] => list[locale],
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      pick,
      pickList,
    }),
    [locale, setLocale, pick, pickList],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (context === null) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
