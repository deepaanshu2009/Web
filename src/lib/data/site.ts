// All values are placeholders. Replace the bracketed tokens with your own
// before deploying.

export const siteConfig = {
  name: "[YOUR NAME]",
  title: "[YOUR TITLE]",
  // TODO: replace with your real deployed URL
  url: "https://[YOUR SITE URL]",
  email: "[YOUR EMAIL]",
  description:
    "The personal site of [YOUR NAME] — a [YOUR TITLE] building considered, performant software.",
  ogImage: "/opengraph-image",
  social: {
    // TODO: replace with your real profile URLs
    github: "https://github.com/[YOUR GITHUB USERNAME]",
    linkedin: "https://linkedin.com/in/[YOUR LINKEDIN USERNAME]",
    x: "https://x.com/[YOUR X USERNAME]",
  },
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
