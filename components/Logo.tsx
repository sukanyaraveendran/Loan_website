import Link from "next/link";

type LogoSize = "sm" | "md" | "lg";

type LogoProps = {
  /** For dark red backgrounds: white + gold wordmark */
  variant?: "onLight" | "onDark";
  size?: LogoSize;
  /** Red / gold “B” monogram beside the name */
  showMonogram?: boolean;
  className?: string;
  asLink?: boolean;
};

const sizeClasses: Record<
  LogoSize,
  { big: string; small: string; mono: string }
> = {
  sm: {
    big: "text-xl sm:text-2xl",
    small: "text-base sm:text-lg",
    mono: "size-8 text-sm",
  },
  md: {
    big: "text-2xl sm:text-3xl",
    small: "text-lg sm:text-xl",
    mono: "size-9 text-base",
  },
  lg: {
    big: "text-3xl sm:text-4xl",
    small: "text-xl sm:text-2xl",
    mono: "size-11 text-lg",
  },
};

export function Logo({
  variant = "onLight",
  size = "md",
  showMonogram = true,
  className = "",
  asLink = false,
}: LogoProps) {
  const { big, small, mono } = sizeClasses[size];
  const bigColor =
    variant === "onDark" ? "text-white" : "text-brand-red-800";
  const smallColor =
    variant === "onDark"
      ? "text-brand-gold-bright"
      : "text-brand-gold";

  const monogram =
    showMonogram && (
      <span
        className={`flex ${mono} shrink-0 items-center justify-center rounded-xl font-display font-bold shadow-md ring-2 ${
          variant === "onDark"
            ? "bg-white/15 text-brand-gold-bright ring-brand-gold-bright/40"
            : "bg-brand-red-800 text-brand-gold-bright ring-brand-gold/35"
        }`}
        aria-hidden
      >
        B
      </span>
    );

  const wordmark = (
    <span
      className={`font-display inline-flex items-baseline gap-0.5 font-bold leading-none tracking-tight`}
    >
      <span className={`${big} ${bigColor}`}>Big</span>
      <span className={`${small} ${smallColor}`}>Loans</span>
    </span>
  );

  const inner = (
    <span
      className={`inline-flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.01] ${className}`}
    >
      {monogram}
      {wordmark}
    </span>
  );

  if (asLink) {
    return (
      <Link href="/" className="inline-flex focus-visible:rounded-md">
        {inner}
      </Link>
    );
  }

  return inner;
}
