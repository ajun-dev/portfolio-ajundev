"use client";

import Image from "next/image";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="border-b border-border-subtle bg-editorial"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Copy & CTAs */}
          <FadeInUp className="lg:col-span-7">
            {/* Status & Location Metadata */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-success-border)] bg-[var(--color-success-bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--color-success)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--color-success)]"
                />
                {pick(PROFILE.availabilityLabel)}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                {pick(PROFILE.location)}
              </span>
            </div>

            {/* Primary Brand Identity Eyebrow & Headline */}
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-brand-text">
              {PROFILE.fullName} · AjunDev
            </p>
            <h1
              id="hero-heading"
              className="text-3xl font-bold leading-[1.14] tracking-tight text-ink sm:text-5xl lg:text-[3.125rem]"
            >
              {pick(PROFILE.heroHeadline)}
            </h1>

            {/* Sub-headline */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {pick(PROFILE.heroSubheadline)}
            </p>

            {/* Primary & Secondary CTAs (min 48px touch targets) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active"
              >
                <span>{t.hero.viewWorksCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.cvPath}
                download={PROFILE.contact.cvFilename}
                aria-label={t.hero.downloadCvAriaLabel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-6 py-3 text-base font-semibold text-ink transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.downloadCvCta}</span>
              </a>
            </div>
          </FadeInUp>

          {/* Right Column: Monochrome Editorial Portrait Frame */}
          <FadeInUp delay={0.08} className="lg:col-span-5">
            <figure className="mx-auto max-w-sm rounded-2xl border border-border-subtle bg-surface p-2.5 shadow-[0_1px_2px_rgba(17,24,39,0.04)] dark:shadow-none lg:ml-auto lg:mr-0 lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-subtle">
                <Image
                  src={PROFILE.heroPortrait.src}
                  alt={pick(PROFILE.heroPortrait.alt)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 440px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1">
                <p className="text-sm font-semibold text-ink">
                  {PROFILE.fullName}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {pick(PROFILE.heroPortrait.caption)}
                </p>
              </figcaption>
            </figure>
          </FadeInUp>
        </div>

        {/* Clean Utilitarian Profile Strip */}
        <FadeInUp delay={0.12}>
          <dl className="mt-14 grid grid-cols-1 gap-4 border-t border-border-subtle pt-8 sm:grid-cols-3 sm:gap-8">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {t.hero.roleLabel}
              </dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {PROFILE.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {t.hero.focusLabel}
              </dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {t.hero.focusValue}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {t.hero.toolsLabel}
              </dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {t.hero.toolsValue}
              </dd>
            </div>
          </dl>
        </FadeInUp>
      </div>
    </section>
  );
}
