import type { Social } from "@/types/social";

export interface HeroData {
  eyebrow: string;
  name: string;
  title: string;
  /** Taglines that rotate in the hero intro. All placeholders. */
  intro: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  socials: Social[];
}

export const hero: HeroData = {
  eyebrow: "Portfolio · 2026",
  // TODO: replace with your name
  name: "[YOUR NAME]",
  // TODO: replace with your title
  title: "[YOUR TITLE] — building considered software.",
  // TODO: replace each line with a real tagline
  intro: [
    "[YOUR TAGLINE — what you build]",
    "[YOUR TAGLINE — your focus area]",
    "[YOUR TAGLINE — your craft]",
  ],
  primaryCta: { label: "View my work", href: "#projects" },
  secondaryCta: { label: "Contact me", href: "#contact" },
  socials: [
    { kind: "github", label: "GitHub", href: "https://github.com/[YOUR GITHUB USERNAME]" },
    { kind: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/[YOUR LINKEDIN USERNAME]" },
    { kind: "x", label: "X", href: "https://x.com/[YOUR X USERNAME]" },
    { kind: "email", label: "Email", href: "mailto:[YOUR EMAIL]" },
  ],
};
