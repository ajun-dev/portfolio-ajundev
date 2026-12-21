"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Code2, LayoutGrid, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { FRONTEND_PROJECTS } from "@/data/frontend-projects";
import type { ProjectCategory, WorkTrack } from "@/types/portfolio";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Locale, TranslationDictionary } from "@/lib/i18n/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  WorkShowcaseCard,
  type ResolvedWorkLink,
} from "@/components/sections/WorkShowcaseCard";

const INITIAL_VISIBLE_COUNT = 4;

interface UnifiedWorkItem {
  readonly id: string;
  readonly title: string;
  readonly meta: string;
  readonly disciplineBadge: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly links: readonly ResolvedWorkLink[];
}

function mapFrontendToUnified(
  locale: Locale,
  dict: TranslationDictionary,
): readonly UnifiedWorkItem[] {
  return FRONTEND_PROJECTS.map((project) => ({
    id: `fe-${project.id}`,
    title: project.title,
    meta: `${project.year} · ${project.techLabel}`,
    disciplineBadge: dict.works.badgeFrontend,
    summary: project.summary[locale],
    highlights: project.highlights[locale],
    image: project.image,
    imageAlt: project.imageAlt[locale],
    links: [
      {
        label: dict.works.liveDemoLabel,
        url: project.liveUrl,
        kind: "demo",
      },
      ...(project.repoUrl
        ? [
            {
              label: dict.works.githubLabel,
              url: project.repoUrl,
              kind: "github" as const,
            },
          ]
        : []),
      ...(project.extraLinks ?? []).map((extra) => ({
        label: extra.label[locale],
        url: extra.url,
        ...(extra.kind !== undefined ? { kind: extra.kind } : {}),
      })),
    ],
  }));
}

function mapUiUxToUnified(
  projects: typeof PROJECTS,
  locale: Locale,
  dict: TranslationDictionary,
): readonly UnifiedWorkItem[] {
  return projects.map((project) => ({
    id: `uiux-${project.id}`,
    title: project.title,
    meta: `${project.year} · ${project.categoryLabel[locale]}`,
    disciplineBadge: dict.works.badgeUiUx,
    summary: project.summary[locale],
    highlights: project.highlights[locale],
    image: project.image,
    imageAlt: project.imageAlt[locale],
    links: project.links.map((link) => ({
      label: link.label[locale],
      url: link.url,
      ...(link.kind !== undefined ? { kind: link.kind } : {}),
    })),
  }));
}

function buildCuratedAllWorks(
  locale: Locale,
  dict: TranslationDictionary,
): readonly UnifiedWorkItem[] {
  const frontend = mapFrontendToUnified(locale, dict);
  const uiUx = mapUiUxToUnified(PROJECTS, locale, dict);
  // Alternate per row on 2-col desktop grid: left Frontend, right UI/UX
  const interleaved: UnifiedWorkItem[] = [];
  const maxPairs = Math.max(frontend.length, uiUx.length);

  for (let i = 0; i < maxPairs; i += 1) {
    if (frontend[i]) interleaved.push(frontend[i]);
    if (uiUx[i]) interleaved.push(uiUx[i]);
  }

  return interleaved;
}

export function SelectedWorksSection() {
  const { locale, t } = useLanguage();
  const [activeTrack, setActiveTrack] = useState<WorkTrack>("semua");
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("semua");
  const [isExpanded, setIsExpanded] = useState(false);

  const totalCount = FRONTEND_PROJECTS.length + PROJECTS.length;

  const filterOptions: readonly {
    readonly value: ProjectCategory;
    readonly label: string;
  }[] = [
    { value: "semua", label: t.works.filterAllUiUx },
    { value: "mobile-web", label: t.works.filterMobileWeb },
    { value: "web-platform", label: t.works.filterWebPlatform },
  ];

  const filteredWorks = useMemo<readonly UnifiedWorkItem[]>(() => {
    if (activeTrack === "frontend") {
      return mapFrontendToUnified(locale, t);
    }
    if (activeTrack === "ui-ux") {
      const filtered =
        activeCategory === "semua"
          ? PROJECTS
          : PROJECTS.filter(
              (project) => project.filterCategory === activeCategory,
            );
      return mapUiUxToUnified(filtered, locale, t);
    }
    return buildCuratedAllWorks(locale, t);
  }, [activeCategory, activeTrack, locale, t]);

  const hasOverflow = filteredWorks.length > INITIAL_VISIBLE_COUNT;
  const displayedWorks =
    isExpanded || !hasOverflow
      ? filteredWorks
      : filteredWorks.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = filteredWorks.length - displayedWorks.length;

  const handleTrackChange = (track: WorkTrack) => {
    setActiveTrack(track);
    setActiveCategory("semua");
    setIsExpanded(false);
  };

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setIsExpanded(false);
  };

  const handleToggleExpand = () => {
    if (isExpanded) {
      setIsExpanded(false);
      const sectionEl = document.getElementById("karya");
      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top < 0) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section
      id="karya"
      aria-labelledby="karya-heading"
      className="border-b border-border-subtle bg-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="karya-heading"
          indexLabel={t.works.indexLabel}
          title={t.works.title}
          description={t.works.description}
        />

        {/* Primary Discipline Tabs & UI/UX Sub-Filters */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label={t.works.disciplineTabsAriaLabel}
            className="inline-flex flex-wrap gap-2 rounded-xl border border-border-subtle bg-surface p-1.5"
          >
            <button
              id="tab-semua"
              type="button"
              role="tab"
              aria-selected={activeTrack === "semua"}
              aria-controls="panel-karya"
              onClick={() => handleTrackChange("semua")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${
                activeTrack === "semua"
                  ? "bg-brand text-on-brand"
                  : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>{t.works.tabAll}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "semua"
                    ? "bg-white/20 text-on-brand"
                    : "bg-surface-subtle text-ink-secondary"
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              id="tab-frontend"
              type="button"
              role="tab"
              aria-selected={activeTrack === "frontend"}
              aria-controls="panel-karya"
              onClick={() => handleTrackChange("frontend")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${
                activeTrack === "frontend"
                  ? "bg-brand text-on-brand"
                  : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
              }`}
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.works.tabFrontend}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "frontend"
                    ? "bg-white/20 text-on-brand"
                    : "bg-surface-subtle text-ink-secondary"
                }`}
              >
                {FRONTEND_PROJECTS.length}
              </span>
            </button>

            <button
              id="tab-ui-ux"
              type="button"
              role="tab"
              aria-selected={activeTrack === "ui-ux"}
              aria-controls="panel-karya"
              onClick={() => handleTrackChange("ui-ux")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${
                activeTrack === "ui-ux"
                  ? "bg-brand text-on-brand"
                  : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{t.works.tabUiUx}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "ui-ux"
                    ? "bg-white/20 text-on-brand"
                    : "bg-surface-subtle text-ink-secondary"
                }`}
              >
                {PROJECTS.length}
              </span>
            </button>
          </div>

          {activeTrack === "ui-ux" ? (
            <div
              role="group"
              aria-label={t.works.filterAriaLabel}
              className="flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((option) => {
                const isActive = activeCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(option.value)}
                    className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-brand-border bg-brand-subtle text-brand-text"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:bg-surface-subtle hover:text-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Unified Showcase Grid */}
        <div
          id="panel-karya"
          role="tabpanel"
          aria-labelledby={`tab-${activeTrack}`}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {displayedWorks.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: Math.min(index, 5) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <WorkShowcaseCard
                title={work.title}
                meta={work.meta}
                disciplineBadge={work.disciplineBadge}
                summary={work.summary}
                highlights={work.highlights}
                image={work.image}
                imageAlt={work.imageAlt}
                links={work.links}
              />
            </motion.div>
          ))}
        </div>

        {/* Progressive Disclosure Control */}
        {hasOverflow ? (
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="font-mono text-xs text-ink-muted">
              {t.works.showingPrefix} {displayedWorks.length} {t.works.showingOf}{" "}
              {filteredWorks.length} {t.works.showingSuffix}
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="panel-karya"
              onClick={handleToggleExpand}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-brand-border bg-surface px-6 text-sm font-semibold text-brand-text shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-colors hover:bg-brand hover:text-on-brand dark:shadow-none"
            >
              {isExpanded ? (
                <>
                  <span>{t.works.showLess}</span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    {t.works.showMorePrefix} {hiddenCount} {t.works.showMoreSuffix}
                  </span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
