/** A dashed frame round a hill and a sun, the sign for a placeholder image. Decorative: words always go with it, for a screen reader and in a tooltip. */
export function PlaceholderIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" strokeDasharray="3 3" />
      <circle cx="9" cy="9" r="1.5" />
      <path d="m7 17 4-4 2 2 2-2 2 4Z" />
    </svg>
  );
}
