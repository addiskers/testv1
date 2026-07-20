import { cn } from "@/lib/utils";

// SuperVoice wordmark, rendered as a self-contained SVG (no image assets needed).
// It scales exactly like an <img>: height is set by the caller via className (e.g.
// "h-7") and width stays auto so each lockup keeps its aspect ratio.
//
// Theme-aware: the "Super" text uses `currentColor`, so it flips with the
// surrounding text color (dark on light surfaces, light on dark). Pass `inverse`
// to force the light treatment on an always-dark surface (e.g. the auth brand
// panel). Pass `mark` to render just the square "SV" mark (e.g. the sidebar header).
const ACCENT = "#6d5efc"; // SuperVoice brand accent (violet)
const FONT =
  "var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, sans-serif";

export function BrandLogo({
  className,
  inverse = false,
  mark = false,
}: {
  className?: string;
  inverse?: boolean;
  mark?: boolean;
}) {
  if (mark) {
    return (
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label="SuperVoice"
        className={cn("w-auto select-none", className)}
      >
        <rect width="100" height="100" rx="24" fill={ACCENT} />
        <text
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={FONT}
          fontSize="48"
          fontWeight="800"
          fill="#ffffff"
        >
          SV
        </text>
      </svg>
    );
  }

  const superFill = inverse ? "#ffffff" : "currentColor";
  return (
    <svg
      viewBox="0 0 460 100"
      role="img"
      aria-label="SuperVoice"
      className={cn("block w-auto select-none", className)}
    >
      <rect x="2" y="10" width="80" height="80" rx="20" fill={ACCENT} />
      <text
        x="42"
        y="52"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={FONT}
        fontSize="40"
        fontWeight="800"
        fill="#ffffff"
      >
        SV
      </text>
      <text
        x="102"
        y="52"
        dominantBaseline="central"
        fontFamily={FONT}
        fontSize="52"
        fontWeight="700"
        letterSpacing="-1.5"
        textLength="352"
        lengthAdjust="spacingAndGlyphs"
      >
        <tspan fill={superFill}>Super</tspan>
        <tspan fill={ACCENT}>Voice</tspan>
      </text>
    </svg>
  );
}
