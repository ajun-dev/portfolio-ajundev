"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-text">
        {t.notFound.eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
        {t.notFound.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-secondary">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand px-6 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.notFound.backHome}</span>
      </Link>
    </section>
  );
}
