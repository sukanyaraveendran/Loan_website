type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-[0.2em] ${
            light ? "text-brand-gold-bright" : "text-brand-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r ${
          light
            ? "from-brand-gold-bright/90 via-white/40 to-transparent"
            : "from-brand-red-800 via-brand-gold/70 to-transparent"
        }`}
        aria-hidden
      />
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-white/80" : "text-brand-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
