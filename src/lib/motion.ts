import type { Variants } from "framer-motion";

const easeOutQuart = [0.22, 1, 0.36, 1] as const;

/** Soft upward fade — default entrance. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutQuart },
  },
};

/** Simple opacity-only fade — used when `prefers-reduced-motion` is set. */
export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: easeOutQuart } },
};

/** Stagger parent. Pairs with `fadeUp` / `fade` children. */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

/** Subtle parallax for the hero interactive element. */
export const floaty: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutQuart },
  },
};
