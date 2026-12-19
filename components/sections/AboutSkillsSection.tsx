import {
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  PenTool,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function AboutSkillsSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="border-b border-[#E5E7EB] bg-[#F9F8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="tentang-heading"
          indexLabel="02 / Tentang & Keahlian"
          title={PROFILE.aboutTitle}
        />

        {/* Recruiter Quick Highlights */}
        <FadeInUp className="mb-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROFILE.careerHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1F3D2B]">
                  {item.metric}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[#111827]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Profile & Principles */}
          <FadeInUp className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                Tentang Saya
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#111827]">
                {PROFILE.fullName}{" "}
                <span className="font-mono text-sm font-semibold text-[#1F3D2B]">
                  (AjunDev)
                </span>
              </h3>
              <p className="mt-1 font-mono text-xs text-[#1F3D2B]">
                {PROFILE.role} · {PROFILE.location}
              </p>

              <div className="mt-5 space-y-4">
                {PROFILE.aboutParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-[#4B5563]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#111827]">
                <GraduationCap
                  className="h-4 w-4 text-[#1F3D2B]"
                  aria-hidden="true"
                />
                Pendidikan
              </h3>
              <ol className="mt-5 space-y-4">
                {PROFILE.education.map((edu) => (
                  <li
                    key={edu.institution}
                    className="border-l-2 border-[#C5D9CD] pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#111827]">
                        {edu.institution}
                      </h4>
                      <span className="rounded bg-[#EDF4F0] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1F3D2B]">
                        {edu.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {edu.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Design Principles */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#111827]">
                <Compass className="h-4 w-4 text-[#1F3D2B]" aria-hidden="true" />
                Cara Kerja &amp; Prinsip
              </h3>
              <div className="mt-5 space-y-4">
                {PROFILE.principles.map((principle) => (
                  <div
                    key={principle.title}
                    className="border-l-2 border-[#C5D9CD] pl-4"
                  >
                    <h4 className="text-base font-semibold text-[#111827]">
                      {principle.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          {/* Right Column: Core Skills & Tools */}
          <FadeInUp delay={0.08} className="space-y-6 lg:col-span-6">
            {/* Core Skills */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-semibold text-[#111827]">
                  <Layers
                    className="h-4 w-4 text-[#1F3D2B]"
                    aria-hidden="true"
                  />
                  Keahlian Utama
                </h3>
                <Badge variant="brand" mono>
                  {PROFILE.skills.length} Keahlian
                </Badge>
              </div>

              <ul className="mt-5 divide-y divide-[#F3F4F6]">
                {PROFILE.skills.map((skill) => (
                  <li key={skill.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#1F3D2B]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-base font-semibold text-[#111827]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                          {skill.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-semibold text-[#111827]">
                  <PenTool
                    className="h-4 w-4 text-[#1F3D2B]"
                    aria-hidden="true"
                  />
                  Tools &amp; Teknologi
                </h3>
                <Badge variant="neutral" mono>
                  Desain &amp; Kode
                </Badge>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4"
                  >
                    <p className="font-mono text-xs text-[#1F3D2B]">
                      {tool.category}
                    </p>
                    <h4 className="mt-1 text-lg font-bold text-[#111827]">
                      {tool.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {tool.description}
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
