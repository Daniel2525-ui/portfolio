/** The Wisdom Builds logo, same drawing as app/icon.svg. Decorative: always sits beside the brand name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" fill="#C2410C" />
      <path d="M15 9.6 6.8 14.2v10.4l8.2-3.6z" fill="#fff" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M17 9.6l8.2 4.6v10.4L17 21z" fill="#fff" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
