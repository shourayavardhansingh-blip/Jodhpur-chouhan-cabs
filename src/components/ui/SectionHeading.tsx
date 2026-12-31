interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      } mb-10 sm:mb-14`}
    >
      <div
        className={`flex items-center gap-3 mb-3 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-8 bg-gold" />
        <span
          className={`text-xs font-nav font-semibold uppercase tracking-[0.22em] ${
            isDark ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </span>
        {align === "center" && <span className="h-px w-8 bg-gold" />}
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-balance ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? "text-sand-light/85" : "text-charcoal-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
