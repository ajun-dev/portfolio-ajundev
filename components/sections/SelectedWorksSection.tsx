"use client";

import { useState, useMemo } from "react";
import { Code2, ExternalLink, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { FRONTEND_PROJECTS } from "@/data/frontend-projects";
import { PROFILE } from "@/data/profile";
import type { ProjectCategory, WorkTrack } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { WorkShowcaseCard } from "@/components/sections/WorkShowcaseCard";

interface FilterOption {
  readonly value: ProjectCategory;
  readonly label: string;
}

const FILTER_OPTIONS: readonly FilterOption[] = [
  { value: "semua", label: "Semua" },
  { value: "mobile-web", label: "Mobile & Admin Web" },
  { value: "web-platform", label: "Web Platform" },
];

export function SelectedWorksSection() {
  const [activeTrack, setActiveTrack] = useState<WorkTrack>("ui-ux");
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("semua");

  const filteredUiUxProjects = useMemo(() => {
    if (activeCategory === "semua") return PROJECTS;
    return PROJECTS.filter(
      (project) => project.filterCategory === activeCategory,
    );
  }, [activeCategory]);

  const handleTrackChange = (track: WorkTrack) => {
    setActiveTrack(track);
    setActiveCategory("semua");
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
          indexLabel="01 / Selected Works"
          title="Selected Works"
          description="Pratinjau visual karya UI/UX Design dan Frontend Development—klik langsung untuk melihat desain atau mencoba live demo proyek."
        />

        {/* Primary Discipline Tabs & Category Pills */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Pilih kategori disiplin proyek"
            className="inline-flex flex-wrap gap-2 rounded-xl border border-[#E5E7EB] bg-white p-1.5"
          >
            <button
              id="tab-ui-ux"
              type="button"
              role="tab"
              aria-selected={activeTrack === "ui-ux"}
              aria-controls="panel-ui-ux"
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

            <button
              id="tab-frontend"
              type="button"
              role="tab"
              aria-selected={activeTrack === "frontend"}
              aria-controls="panel-frontend"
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
                    : FRONTEND_PROJECTS.length > 0
                      ? "bg-[#F3F4F6] text-[#4B5563]"
                      : "bg-[#FFFBEB] text-[#B45309]"
                }`}
              >
                {FRONTEND_PROJECTS.length > 0
                  ? FRONTEND_PROJECTS.length
                  : "Segera"}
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
                    onClick={() => setActiveCategory(option.value)}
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

        {/* PANEL 1: UI/UX DESIGN VISUAL SHOWCASE */}
        {activeTrack === "ui-ux" ? (
          <div
            id="panel-ui-ux"
            role="tabpanel"
            aria-labelledby="tab-ui-ux"
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {filteredUiUxProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <WorkShowcaseCard
                  title={project.title}
                  meta={`${project.year} · ${project.categoryLabel}`}
                  image={project.image}
                  imageAlt={project.imageAlt}
                  links={project.links}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          /* PANEL 2: FRONTEND DEVELOPMENT VISUAL SHOWCASE */
          <div
            id="panel-frontend"
            role="tabpanel"
            aria-labelledby="tab-frontend"
          >
            {FRONTEND_PROJECTS.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-8 sm:p-12"
              >
                <div className="mx-auto flex max-w-xl flex-col items-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#C5D9CD] bg-[#EDF4F0] text-[#1F3D2B]">
                    <Code2 className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="mt-5">
                    <Badge variant="warning" mono>
                      In Curation · Coming Soon
                    </Badge>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#111827] sm:text-2xl">
                    Showcase Frontend Development Segera Hadir
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                    Proyek web berbasis Next.js, React, TypeScript, dan Tailwind
                    CSS akan segera ditambahkan lengkap dengan pratinjau visual,
                    tautan Live Demo, dan Source Code GitHub.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleTrackChange("ui-ux")}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1F3D2B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Karya UI/UX</span>
                    </button>

                    <a
                      href={PROFILE.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Lihat repositori kode di GitHub (buka di tab baru)"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1F3D2B] hover:text-[#1F3D2B]"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>Kunjungi GitHub</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[#6B7280]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {FRONTEND_PROJECTS.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <WorkShowcaseCard
                      title={project.title}
                      meta={`${project.year} · ${project.techLabel}`}
                      image={project.image}
                      imageAlt={project.imageAlt}
                      links={[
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
                      ]}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
