"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectCaseStudy, UiUxProject } from "@/types/portfolio";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

interface CaseStudyModalProps {
  readonly project: UiUxProject | null;
  readonly onClose: () => void;
}

function CaseStudyContent({
  project,
  study,
}: {
  readonly project: UiUxProject;
  readonly study: ProjectCaseStudy;
}) {
  const { locale, t } = useLanguage();
  const cs = t.caseStudy;

  return (
    <div className="space-y-10 pb-6">
      {/* Header Preview Image + Direct Links */}
      <div className="space-y-5">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-subtle">
          <Image
            src={project.image}
            alt={project.imageAlt[locale]}
            fill
            sizes="(max-width: 768px) 100vw, 880px"
            className="object-cover"
          />
        </div>

        <div className="rounded-xl border border-border-subtle bg-editorial p-4 text-xs leading-relaxed text-ink-secondary">
          <span className="font-semibold text-ink">{cs.disclaimerLabel} </span>
          {study.disclaimer[locale]}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.links.map((link) => {
            const isPrimary = link.kind === "prototype";
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isPrimary
                    ? "inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-brand px-4 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-hover"
                    : "inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-subtle bg-page px-4 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
                }
              >
                {link.kind === "prototype" ? (
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                ) : null}
                <span>{link.label[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            );
          })}
          <a
            href={study.figjamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-brand-border bg-brand-subtle px-4 text-xs font-semibold text-brand-text transition-colors hover:bg-brand hover:text-on-brand"
          >
            <span>{study.figjamLabel[locale]}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 01 · Overview & Role */}
      <section className="space-y-4 border-t border-border-subtle pt-8">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {cs.sectionOverview}
        </h3>
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-border-subtle bg-editorial p-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {cs.roleLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {study.role[locale]}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {cs.scopeLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {study.scope[locale]}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {cs.standardsLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {study.standards.join(" · ")}
            </p>
          </div>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-ink-secondary">
          {study.overviewParagraphs[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            {cs.deliverablesLabel}
          </p>
          <ul className="space-y-1.5 text-sm text-ink-secondary">
            {study.deliverables[locale].map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-text" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · Problem Statement & Why It Matters */}
      <section className="space-y-4 border-t border-border-subtle pt-8">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {cs.sectionProblems}
        </h3>
        <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface">
          {study.problems.map((prob) => (
            <div key={prob.id} className="space-y-2.5 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-brand-subtle px-2 py-0.5 font-mono text-[11px] font-bold text-brand-text">
                  {prob.id}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  {prob.rule}
                </span>
              </div>
              <h4 className="text-sm font-bold text-ink">
                {prob.title[locale]}
              </h4>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {prob.description[locale]}
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1 text-xs sm:grid-cols-2">
                <p className="rounded-lg bg-editorial px-3 py-2 text-ink-secondary">
                  <strong className="text-ink">{cs.userImpactLabel}: </strong>
                  {prob.userImpact[locale]}
                </p>
                <p className="rounded-lg bg-editorial px-3 py-2 text-ink-secondary">
                  <strong className="text-ink">{cs.businessImpactLabel}: </strong>
                  {prob.businessImpact[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · Redesign Solution (Before / After) */}
      <section className="space-y-4 border-t border-border-subtle pt-8">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {cs.sectionRedesign}
        </h3>
        <div className="space-y-4">
          {study.beforeAfter.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-ink">
                  {item.title[locale]}
                </h4>
                <span className="font-mono text-[11px] text-ink-muted">
                  {item.linkedProblem}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border-subtle bg-editorial p-3.5">
                  <p className="font-mono text-[11px] font-semibold text-ink-muted">
                    {cs.beforeLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {item.before[locale]}
                  </p>
                </div>
                <div className="rounded-lg border border-brand-border bg-brand-subtle p-3.5">
                  <p className="font-mono text-[11px] font-semibold text-brand-text">
                    {cs.afterLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {item.after[locale]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 · Testing & Iteration */}
      <section className="space-y-6 border-t border-border-subtle pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold tracking-tight text-ink">
            {cs.sectionTesting}
          </h3>
          <span className="rounded-full border border-brand-border bg-brand-subtle px-3 py-1 font-mono text-[11px] font-semibold text-brand-text">
            {study.testingStatus[locale]}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-ink-secondary">
          {study.testingNote[locale]}
        </p>

        {/* UT Task Scenarios */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-ink">
            {cs.utScenariosHeading}
          </h4>
          <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface">
            {study.utTasks.map((task) => (
              <div key={task.id} className="space-y-1.5 p-4 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-brand-text">
                    {task.id}
                  </span>
                  <span className="text-xs text-ink-muted">
                    {cs.startLabel}: {task.startPoint[locale]}
                  </span>
                </div>
                <p className="text-ink">{task.scenario[locale]}</p>
                <p className="text-xs text-ink-secondary">
                  <strong className="text-ink">{cs.criteriaLabel}: </strong>
                  {task.successCriteria[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Table Template */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-ink">{cs.analysisHeading}</h4>
          <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="border-b border-border-subtle bg-editorial text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                <tr>
                  <th className="px-3 py-2.5">{cs.colTask}</th>
                  <th className="px-3 py-2.5">{cs.colParticipant}</th>
                  <th className="px-3 py-2.5">{cs.colWorked}</th>
                  <th className="px-3 py-2.5">{cs.colDidntWork}</th>
                  <th className="px-3 py-2.5">{cs.colInsight}</th>
                  <th className="px-3 py-2.5">{cs.colPriority}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-ink-secondary">
                {study.analysisRows.map((row) => (
                  <tr
                    key={`${row.task}-${row.participant.en}`}
                    className={
                      row.isExample ? "bg-brand-subtle/40" : "bg-surface"
                    }
                  >
                    <td className="px-3 py-2.5 font-mono font-semibold text-ink">
                      {row.task}
                    </td>
                    <td className="px-3 py-2.5 font-medium text-ink">
                      {row.participant[locale]}
                    </td>
                    <td className="px-3 py-2.5">
                      {row.worked[locale] || (
                        <span className="italic text-ink-muted">
                          {cs.emptyCell}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      {row.didntWork[locale] || (
                        <span className="italic text-ink-muted">
                          {cs.emptyCell}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      {row.insight[locale] || (
                        <span className="italic text-ink-muted">
                          {cs.emptyCell}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono font-semibold text-ink">
                      {row.priority}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Iteration Log */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-ink">{cs.iterationHeading}</h4>
          <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface">
            {study.iterations.map((it) => (
              <div key={it.id} className="space-y-1.5 p-4 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-brand-text">
                    {it.id}
                  </span>
                  <span className="rounded-md border border-border-subtle bg-editorial px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                    {it.label[locale]}
                  </span>
                </div>
                <p className="text-ink-secondary">
                  <strong className="text-ink">v1 → v2: </strong>
                  {it.change[locale]}
                </p>
                <p className="text-xs text-ink-muted">
                  <strong className="text-ink-secondary">
                    {cs.retestLabel}:{" "}
                  </strong>
                  {it.retestPlan[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · Challenges & Trade-offs */}
      <section className="space-y-4 border-t border-border-subtle pt-8">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {cs.sectionChallenges}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {study.challenges.map((ch) => (
            <div
              key={ch.title.en}
              className="rounded-xl border border-border-subtle bg-editorial p-4"
            >
              <h4 className="text-sm font-bold text-ink">
                {ch.title[locale]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {ch.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 · Future Improvements & Key Takeaways */}
      <section className="space-y-4 border-t border-border-subtle pt-8">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {cs.sectionFuture}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-surface p-4">
            <h4 className="text-sm font-bold text-ink">{cs.futureHeading}</h4>
            <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
              {study.futureImprovements[locale].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-brand-border bg-brand-subtle p-4">
            <h4 className="text-sm font-bold text-brand-text">
              {cs.takeawaysHeading}
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-ink">
              {study.keyTakeaways[locale].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { locale, t } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const study = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && study ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-subtle bg-page shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-surface px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-brand-text">
                  {project.year} · {project.categoryLabel[locale]}
                </p>
                <h2
                  id="case-study-dialog-title"
                  className="truncate text-lg font-bold tracking-tight text-ink sm:text-xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.caseStudy.closeLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-page text-ink transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 pt-5 sm:px-7 sm:pt-6">
              <CaseStudyContent project={project} study={study} />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
