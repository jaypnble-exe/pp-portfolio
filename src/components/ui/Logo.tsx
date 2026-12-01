/**
 * "<//>" mark: each slash is a P stem with a chevron bowl on its top half —
 * a mirrored P on the left and a P on the right (Pejay Paronable, as a code tag).
 * Monochrome (inherits the text colour). Decorative: pair it with the visible name.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 64" aria-hidden="true" className={className}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 54 L32 10 L8 21 L27 32" />
        <path d="M33 54 L43 10 L64 21 L38 32" />
      </g>
    </svg>
  );
}
