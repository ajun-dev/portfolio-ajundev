"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import type { ProjectCategory, UiUxProject } from "@/types/portfolio";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Locale, TranslationDictionary } from "@/lib/i18n/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  WorkShowcaseCard,
  type ResolvedWorkLink,
} from "@/components/sections/WorkShowcaseCard";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";

const INITIAL_VISIBLE_COUNT = 4;

interface UnifiedWorkItem {
  readonly id: string;
  readonly project: UiUxProject;
  readonly title: string;
  readonly meta: string;
  readonly disciplineBadge: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly links: readonly ResolvedWorkLink[];
}

function mapUiUxToUnified(
  projects: typeof PROJECTS,
  locale: Locale,
  dict: TranslationDictionary,
): readonly UnifiedWorkItem[] {
  return projects.map((project) => ({
    id: `uiux-${project.id}`,
    project,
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

export function SelectedWorksSection() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("semua");
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<UiUxProject | null>(
    null,
  );

  const filterOptions: readonly {
    readonly value: ProjectCategory;
    readonly label: string;
  }[] = [
    { value: "semua", label: t.works.filterAllUiUx },
    { value: "mobile", label: t.works.filterMobileWeb },
    { value: "web", label: t.works.filterWebPlatform },
  ];

  const filteredWorks = useMemo<readonly UnifiedWorkItem[]>(() => {
    const filtered =
      activeCategory === "semua"
        ? PROJECTS
        : PROJECTS.filter((project) =>
            project.filterCategories.includes(activeCategory),
          );
    return mapUiUxToUnified(filtered, locale, t);
  }, [activeCategory, locale, t]);

  const hasOverflow = filteredWorks.length > INITIAL_VISIBLE_COUNT;
  const displayedWorks =
    isExpanded || !hasOverflow
      ? filteredWorks
      : filteredWorks.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = filteredWorks.length - displayedWorks.length;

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

        {/* UI/UX Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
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
          <p className="font-mono text-xs text-ink-muted">
            {filteredWorks.length} {t.works.showingSuffix}
          </p>
        </div>

        {/* Showcase Grid */}
        <div
          id="panel-karya"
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
                imageAspect={work.project.imageAspect}
                links={work.links}
                figjamUrl={work.project.caseStudy?.figjamUrl}
                onOpenCaseStudy={
                  work.project.caseStudy
                    ? () => setActiveCaseStudy(work.project)
                    : undefined
                }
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

      {/* Integrated 6-Section Case Study Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
