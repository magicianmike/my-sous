/** A sprig of herb, the sign for Ingredients. Decorative: words always go with it. */
export function SprigIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21V8M12 14c-3.5 0-6-2.2-6-5.5 3.5 0 6 2.2 6 5.5zM12 11c0-3.3 2.5-5.5 6-5.5 0 3.3-2.5 5.5-6 5.5zM12 8c-1.5-1-2-2.5-1.5-4.5 1.8.6 2.5 2.4 1.5 4.5z" />
    </svg>
  );
}
