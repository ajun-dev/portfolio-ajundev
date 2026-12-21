"use client";

import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t, pick } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-editorial">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-ink">{PROFILE.fullName}</p>
          <p className="mt-0.5 font-mono text-xs text-ink-muted">
            {PROFILE.role} · {pick(PROFILE.location)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-ink-secondary">
          <Link
            href="/#karya"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            {t.nav.works}
          </Link>
          <Link
            href="/#tentang"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/#kontak"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            {t.nav.contact}
          </Link>
          <a
            href={pick(PROFILE.contact.whatsappUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            WhatsApp
          </a>
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.instagramUrl}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-brand-text"
          >
            Instagram
          </a>
          <span className="font-mono text-xs text-ink-muted">
            © {currentYear} {PROFILE.brandMark}
          </span>
        </div>
      </div>
    </footer>
  );
}
