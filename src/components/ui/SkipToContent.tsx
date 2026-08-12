/**
 * First focusable element in the document. Hidden until focused, then becomes
 * a high-contrast button at the top-left for keyboard users to skip past the
 * navigation.
 */
export function SkipToContent() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only fixed top-3 left-3 z-50 rounded-md bg-[var(--color-fg)] px-3 py-2 text-sm font-medium text-[var(--color-bg)]"
    >
      Skip to content
    </a>
  );
}
