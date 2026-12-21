"use client";

import {
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  PenTool,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function AboutSkillsSection() {
  const { t, pick, pickList } = useLanguage();

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="border-b border-border-subtle bg-editorial py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="tentang-heading"
          indexLabel={t.about.indexLabel}
          title={pick(PROFILE.aboutTitle)}
        />

        {/* Recruiter Quick Highlights */}
        <FadeInUp className="mb-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROFILE.careerHighlights.map((item) => (
              <div
                key={item.label.id}
                className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-text">
                  {pick(item.metric)}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-ink">
                  {pick(item.label)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {pick(item.detail)}
                </p>
              </div>
            ))}
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Profile & Principles */}
          <FadeInUp className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                {t.about.aboutEyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold text-ink">
                {PROFILE.fullName}{" "}
                <span className="font-mono text-sm font-semibold text-brand-text">
                  (AjunDev)
                </span>
              </h3>
              <p className="mt-1 font-mono text-xs text-brand-text">
                {PROFILE.role} · {pick(PROFILE.location)}
              </p>

              <div className="mt-5 space-y-4">
                {pickList(PROFILE.aboutParagraphs).map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-ink-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
                <GraduationCap
                  className="h-4 w-4 text-brand-text"
                  aria-hidden="true"
                />
                {t.about.educationHeading}
              </h3>
              <ol className="mt-5 space-y-4">
                {PROFILE.education.map((edu) => (
                  <li
                    key={edu.institution}
                    className="border-l-2 border-brand-border pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-ink">
                        {edu.institution}
                      </h4>
                      <span className="rounded bg-brand-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-brand-text">
                        {pick(edu.status)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {pick(edu.detail)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Design Principles */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
                <Compass className="h-4 w-4 text-brand-text" aria-hidden="true" />
                {t.about.principlesHeading}
              </h3>
              <div className="mt-5 space-y-4">
                {PROFILE.principles.map((principle) => (
                  <div
                    key={principle.title.id}
                    className="border-l-2 border-brand-border pl-4"
                  >
                    <h4 className="text-base font-semibold text-ink">
                      {pick(principle.title)}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {pick(principle.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          {/* Right Column: Core Skills & Tools */}
          <FadeInUp delay={0.08} className="space-y-6 lg:col-span-6">
            {/* Core Skills */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
                  <Layers
                    className="h-4 w-4 text-brand-text"
                    aria-hidden="true"
                  />
                  {t.about.skillsHeading}
                </h3>
                <Badge variant="brand" mono>
                  {PROFILE.skills.length} {t.about.skillsCountSuffix}
                </Badge>
              </div>

              <ul className="mt-5 divide-y divide-border-subtle">
                {PROFILE.skills.map((skill) => (
                  <li key={skill.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-brand-text"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-base font-semibold text-ink">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">
                          {pick(skill.detail)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
                  <PenTool
                    className="h-4 w-4 text-brand-text"
                    aria-hidden="true"
                  />
                  {t.about.toolsHeading}
                </h3>
                <Badge variant="neutral" mono>
                  {t.about.toolsBadge}
                </Badge>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-border-subtle bg-page p-4"
                  >
                    <p className="font-mono text-xs text-brand-text">
                      {pick(tool.category)}
                    </p>
                    <h4 className="mt-1 text-lg font-bold text-ink">
                      {tool.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {pick(tool.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
