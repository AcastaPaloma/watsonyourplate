/** Card-red square with a white W — sized and weighted like YC's Y mark. */
export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect width="48" height="48" fill="#C8102E" />
      <path
        d="M11.6 12.6 17.5 35.4 24 18.6 30.5 35.4 36.4 12.6"
        fill="none"
        stroke="#fff"
        strokeWidth="3.1"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
      />
    </svg>
  );
}
