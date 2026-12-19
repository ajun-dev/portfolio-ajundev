import Image from "next/image";
import { ArrowUpRight, Clock, Play } from "lucide-react";
import type { WorkLink } from "@/types/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface WorkShowcaseCardProps {
  title: string;
  meta: string;
  disciplineBadge?: string;
  summary?: string;
  highlights?: readonly string[];
  image: string;
  imageAlt: string;
  links: readonly WorkLink[];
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
  links,
}: WorkShowcaseCardProps) {
  const validLinks = links.filter((link) => isValidHref(link.url));
  const primaryLink = validLinks[0];
  const isSvg = image.toLowerCase().endsWith(".svg");

  const imageFrame = (
    <div className="relative aspect-video w-full overflow-hidden bg-[#F3F4F6]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        unoptimized={isSvg}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      />

      {disciplineBadge ? (
        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-[#E5E7EB]/90 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1F3D2B] shadow-xs backdrop-blur-xs">
          {disciplineBadge}
        </span>
      ) : null}

      {primaryLink ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB]/80 bg-white/95 text-[#111827] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      ) : null}
    </div>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-all duration-300 hover:border-[#C5D9CD] hover:shadow-[0_12px_30px_-14px_rgba(17,24,39,0.12)]">
      {/* Dominant Full-Bleed Visual Preview */}
      {primaryLink ? (
        <a
          href={primaryLink.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka ${primaryLink.label} ${title} (buka di tab baru)`}
          className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1F3D2B]"
        >
          {imageFrame}
        </a>
      ) : (
        imageFrame
      )}

      {/* Editorial Body, Highlights & Direct Links */}
      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[#F3F4F6] bg-white px-5 py-5 sm:px-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="text-base font-bold tracking-tight text-[#111827] sm:text-lg">
              {title}
            </h3>
            <p className="font-mono text-xs text-[#6B7280]">{meta}</p>
          </div>

          {summary ? (
            <p className="text-sm leading-relaxed text-[#4B5563]">{summary}</p>
          ) : null}

          {highlights.length > 0 ? (
            <ul
              aria-label={`Fitur utama ${title}`}
              className="flex flex-wrap gap-1.5 pt-0.5"
            >
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-[#E5E7EB] bg-[#F9F8F5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#374151]"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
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
                  aria-label={`Buka ${link.label} ${title} (buka di tab baru)`}
                  className={
                    isPrimary
                      ? "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#1F3D2B] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
                      : "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 text-xs font-semibold text-[#374151] transition-colors hover:border-[#1F3D2B] hover:bg-white hover:text-[#1F3D2B]"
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
            <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F9F8F5] px-3.5 font-mono text-xs text-[#6B7280]">
              <Clock className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
              <span>Link segera hadir</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
