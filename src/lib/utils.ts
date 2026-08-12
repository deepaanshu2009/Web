import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Compose Tailwind class names safely. Resolves conflicts via `tailwind-merge`
 * and accepts the usual `clsx` shapes (strings, arrays, conditionals).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Format a date range for the experience timeline. */
export function formatRange(start: string, end: string | "present"): string {
  if (end === "present") return `${start} — Present`;
  if (start === end) return start;
  return `${start} — ${end}`;
}
