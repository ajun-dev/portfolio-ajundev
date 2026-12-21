"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Code2, LayoutGrid, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { FRONTEND_PROJECTS } from "@/data/frontend-projects";
import type { ProjectCategory, WorkLink, WorkTrack } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkShowcaseCard } from "@/components/sections/WorkShowcaseCard";

const INITIAL_VISIBLE_COUNT = 4;

interface FilterOption {
  readonly value: ProjectCategory;
  readonly label: string;
}

interface UnifiedWorkItem {
  readonly id: string;
  readonly title: string;
  readonly meta: string;
  readonly disciplineBadge: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly links: readonly WorkLink[];
}

const FILTER_OPTIONS: readonly FilterOption[] = [
  { value: "semua", label: "Semua UI/UX" },
  { value: "mobile-web", label: "Mobile & Admin Web" },
  { value: "web-platform", label: "Web Platform" },
];

function mapFrontendToUnified(): readonly UnifiedWorkItem[] {
  return FRONTEND_PROJECTS.map((project) => ({
    id: `fe-${project.id}`,
    title: project.title,
    meta: `${project.year} · ${project.techLabel}`,
    disciplineBadge: "Frontend Web",
    summary: project.summary,
    highlights: project.highlights,
    image: project.image,
    imageAlt: project.imageAlt,
    links: [
      {
        label: "Live Demo",
        url: project.liveUrl,
        kind: "demo",
      },
      ...(project.repoUrl
        ? [
            {
              label: "GitHub",
              url: project.repoUrl,
              kind: "github" as const,
            },
          ]
        : []),
      ...(project.extraLinks ?? []),
    ],
  }));
}

function mapUiUxToUnified(
  projects: typeof PROJECTS,
): readonly UnifiedWorkItem[] {
  return projects.map((project) => ({
    id: `uiux-${project.id}`,
    title: project.title,
    meta: `${project.year} · ${project.categoryLabel}`,
    disciplineBadge: "UI/UX Design",
    summary: project.summary,
    highlights: project.highlights,
    image: project.image,
    imageAlt: project.imageAlt,
    links: project.links,
  }));
}

function buildCuratedAllWorks(): readonly UnifiedWorkItem[] {
  const frontend = mapFrontendToUnified();
  const uiUx = mapUiUxToUnified(PROJECTS);
  // Selang-seling per baris (grid 2 kolom desktop): kolom kiri Frontend, kolom kanan UI/UX
  const interleaved: UnifiedWorkItem[] = [];
  const maxPairs = Math.max(frontend.length, uiUx.length);

  for (let i = 0; i < maxPairs; i += 1) {
    if (frontend[i]) interleaved.push(frontend[i]);
    if (uiUx[i]) interleaved.push(uiUx[i]);
  }

  return interleaved;
}

export function SelectedWorksSection() {
  const [activeTrack, setActiveTrack] = useState<WorkTrack>("semua");
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("semua");
  const [isExpanded, setIsExpanded] = useState(false);

  const totalCount = FRONTEND_PROJECTS.length + PROJECTS.length;

  const filteredWorks = useMemo<readonly UnifiedWorkItem[]>(() => {
    if (activeTrack === "frontend") {
      return mapFrontendToUnified();
    }
    if (activeTrack === "ui-ux") {
      const filtered =
        activeCategory === "semua"
          ? PROJECTS
          : PROJECTS.filter(
              (project) => project.filterCategory === activeCategory,
            );
      return mapUiUxToUnified(filtered);
    }
    return buildCuratedAllWorks();
  }, [activeCategory, activeTrack]);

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
      className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="karya-heading"
          indexLabel="01 / Karya Pilihan"
          title="Karya Pilihan"
          description="Beberapa proyek frontend yang sudah live di produksi dan studi kasus UI/UX di Figma. Klik langsung untuk coba demo atau lihat desainnya."
        />

        {/* Primary Discipline Tabs & UI/UX Sub-Filters */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Pilih kategori disiplin proyek"
            className="inline-flex flex-wrap gap-2 rounded-xl border border-[#E5E7EB] bg-white p-1.5"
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
                  ? "bg-[#1F3D2B] text-white"
                  : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>Semua Karya</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "semua"
                    ? "bg-white/15 text-white"
                    : "bg-[#F3F4F6] text-[#4B5563]"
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
                  ? "bg-[#1F3D2B] text-white"
                  : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
              }`}
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Frontend Development</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "frontend"
                    ? "bg-white/15 text-white"
                    : "bg-[#F3F4F6] text-[#4B5563]"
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
                  ? "bg-[#1F3D2B] text-white"
                  : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>UI/UX Design</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  activeTrack === "ui-ux"
                    ? "bg-white/15 text-white"
                    : "bg-[#F3F4F6] text-[#4B5563]"
                }`}
              >
                {PROJECTS.length}
              </span>
            </button>
          </div>

          {activeTrack === "ui-ux" ? (
            <div
              role="group"
              aria-label="Saring karya UI/UX"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(option.value)}
                    className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-[#1F3D2B] bg-[#EDF4F0] text-[#1F3D2B]"
                        : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB] hover:bg-[#F3F4F6]"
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

        {/* Progressive Disclosure Control (berlaku otomatis untuk Semua Karya, Frontend, & UI/UX bila > 4 proyek) */}
        {hasOverflow ? (
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="font-mono text-xs text-[#6B7280]">
              Menampilkan {displayedWorks.length} dari {filteredWorks.length}{" "}
              karya
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="panel-karya"
              onClick={handleToggleExpand}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#1F3D2B] bg-white px-6 text-sm font-semibold text-[#1F3D2B] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-colors hover:bg-[#1F3D2B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2B] active:bg-[#162E20]"
            >
              {isExpanded ? (
                <>
                  <span>Tampilkan Lebih Sedikit</span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Lihat {hiddenCount} Karya Lainnya</span>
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
