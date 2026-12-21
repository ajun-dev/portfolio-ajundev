"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#konten-utama" className="skip-link">
      {t.common.skipToContent}
    </a>
  );
}
