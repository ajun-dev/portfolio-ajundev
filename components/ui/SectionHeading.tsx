interface SectionHeadingProps {
  indexLabel: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({
  indexLabel,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl space-y-3 md:mb-12">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#1F3D2B]">
        {indexLabel}
      </p>
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[#4B5563]">{description}</p>
      ) : null}
    </div>
  );
}
