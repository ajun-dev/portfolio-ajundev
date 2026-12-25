"use client";

import Image from "next/image";
import { ArrowUpRight, Clock, Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export interface ResolvedWorkLink {
  readonly label: string;
  readonly url: string;
  readonly kind?: "prototype" | "figma" | "demo" | "github" | "external";
}

interface WorkShowcaseCardProps {
  title: string;
  meta: string;
  disciplineBadge?: string;
  summary?: string;
  highlights?: readonly string[];
  image: string;
  imageAlt: string;
  imageAspect?: "4/3" | "16/9";
  links: readonly ResolvedWorkLink[];
  figjamUrl?: string;
  onOpenCaseStudy?: () => void;
}

function isValidHref(url?: string): url is string {
  return typeof url === "string" && url.trim().length > 0;
}

export function WorkShowcaseCard({
  title,
  meta,
  disciplineBadge,
  summary,
  highlights = [],
  image,
  imageAlt,
  imageAspect = "4/3",
  links,
  figjamUrl,
  onOpenCaseStudy,
}: WorkShowcaseCardProps) {
  const { t } = useLanguage();
  const validLinks = links.filter((link) => isValidHref(link.url));
  const primaryLink = validLinks[0];
  const isSvg = image.toLowerCase().endsWith(".svg");
  const aspectClass = imageAspect === "16/9" ? "aspect-video" : "aspect-[4/3]";

  const imageFrame = (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-surface-subtle`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        unoptimized={isSvg}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] dark:brightness-[0.95]"
      />

      {disciplineBadge ? (
        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-border-subtle bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-text shadow-xs backdrop-blur-xs">
          {disciplineBadge}
        </span>
      ) : null}

      {primaryLink ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/95 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      ) : null}
    </div>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-all duration-300 hover:border-brand-border hover:shadow-[0_12px_30px_-14px_rgba(17,24,39,0.12)] dark:shadow-none dark:hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)]">
      {/* Dominant Full-Bleed Visual Preview */}
      {onOpenCaseStudy ? (
        <button
          type="button"
          onClick={onOpenCaseStudy}
          aria-label={`${t.works.readCaseStudy} — ${title}`}
          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-text"
        >
          {imageFrame}
        </button>
      ) : primaryLink ? (
        <a
          href={primaryLink.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.works.openLinkPrefix} ${primaryLink.label} ${title} (${t.common.openInNewTab})`}
          className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-text"
        >
          {imageFrame}
        </a>
      ) : (
        imageFrame
      )}

      {/* Editorial Body, Highlights & Direct Links */}
      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-border-subtle bg-surface px-5 py-5 sm:px-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            {onOpenCaseStudy ? (
              <button
                type="button"
                onClick={onOpenCaseStudy}
                className="cursor-pointer text-left text-base font-bold tracking-tight text-ink transition-colors hover:text-brand-text sm:text-lg"
              >
                {title}
              </button>
            ) : (
              <h3 className="text-base font-bold tracking-tight text-ink sm:text-lg">
                {title}
              </h3>
            )}
            <p className="font-mono text-xs text-ink-muted">{meta}</p>
          </div>

          {summary ? (
            <p className="text-sm leading-relaxed text-ink-secondary">
              {summary}
            </p>
          ) : null}

          {highlights.length > 0 ? (
            <ul
              aria-label={`${t.works.keyFeaturesPrefix} ${title}`}
              className="flex flex-wrap gap-1.5 pt-0.5"
            >
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border-subtle bg-editorial px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {validLinks.length > 0 ? (
              validLinks.map((link) => {
                const isPrimary =
                  link.kind === "demo" || link.kind === "prototype";
                return (
                  <a
                    key={`${link.label}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.works.openLinkPrefix} ${link.label} ${title} (${t.common.openInNewTab})`}
                    className={
                      isPrimary
                        ? "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-brand px-3.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active"
                        : "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-page px-3.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
                    }
                  >
                    {link.kind === "prototype" ? (
                      <Play
                        className="h-3 w-3 fill-current"
                        aria-hidden="true"
                      />
                    ) : link.kind === "github" ? (
                      <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : null}
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })
            ) : (
              <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-editorial px-3.5 font-mono text-xs text-ink-muted">
                <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span>{t.works.comingSoon}</span>
              </span>
            )}
          </div>

          {isValidHref(figjamUrl) ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border-subtle/70 pt-2.5">
              <a
                href={figjamUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.works.openLinkPrefix} ${t.works.openFigjam} ${title} (${t.common.openInNewTab})`}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary underline-offset-4 transition-colors hover:text-brand-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-text"
              >
                <span>{t.works.openFigjam}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
