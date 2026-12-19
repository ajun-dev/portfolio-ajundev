import Image from "next/image";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="border-b border-[#E5E7EB] bg-[#F9F8F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Copy & CTAs */}
          <FadeInUp className="lg:col-span-7">
            {/* Status & Location Metadata */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 font-mono text-xs font-medium text-[#15803D]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#15803D]"
                />
                {PROFILE.availabilityLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4B5563]">
                <MapPin className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            {/* Primary Brand Identity Eyebrow & Headline */}
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#1F3D2B]">
              {PROFILE.fullName} · AjunDev
            </p>
            <h1
              id="hero-heading"
              className="text-3xl font-bold leading-[1.14] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.125rem]"
            >
              {PROFILE.heroHeadline}
            </h1>

            {/* Sub-headline */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              {PROFILE.heroSubheadline}
            </p>

            {/* Primary & Secondary CTAs (min 48px touch targets) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1F3D2B] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
              >
                <span>Lihat Karya</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.cvPath}
                download={PROFILE.contact.cvFilename}
                aria-label="Unduh CV Arjuna Dwi Wijaksono dalam format PDF"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-6 py-3 text-base font-semibold text-[#111827] transition-colors hover:border-[#1F3D2B] hover:bg-[#EDF4F0]/50 hover:text-[#1F3D2B] active:bg-[#EDF4F0]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh CV</span>
              </a>
            </div>
          </FadeInUp>

          {/* Right Column: Monochrome Editorial Portrait Frame */}
          <FadeInUp delay={0.08} className="lg:col-span-5">
            <figure className="mx-auto max-w-sm rounded-2xl border border-[#E5E7EB] bg-white p-2.5 shadow-[0_1px_2px_rgba(17,24,39,0.04)] lg:ml-auto lg:mr-0 lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F3F4F6]">
                <Image
                  src={PROFILE.heroPortrait.src}
                  alt={PROFILE.heroPortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 440px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-mono text-xs text-[#6B7280]">
                    {PROFILE.heroPortrait.caption}
                  </p>
                </div>
                <span className="rounded border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-1 font-mono text-[11px] font-medium text-[#4B5563]">
                  {PROFILE.heroPortrait.frameCode}
                </span>
              </figcaption>
            </figure>
          </FadeInUp>
        </div>

        {/* Clean Utilitarian Profile Strip */}
        <FadeInUp delay={0.12}>
          <dl className="mt-14 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-3 sm:gap-8">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                Role
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#111827]">
                {PROFILE.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                Core Focus
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#111827]">
                UI/UX Design, Design System &amp; Frontend Web
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                Tools &amp; Tech Stack
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#111827]">
                Figma, React, Next.js, TypeScript, Tailwind CSS &amp; Vercel
              </dd>
            </div>
          </dl>
        </FadeInUp>
      </div>
    </section>
  );
}
