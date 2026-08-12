import { siteConfig } from "@/lib/data/site";

/**
 * Person schema for SEO. The `[YOUR ...]` placeholders here are intentional —
 * Google will still pick this up; replace them in `lib/data/site.ts` before
 * deploying.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin, siteConfig.social.x].filter(
      (u) => !u.includes("[YOUR"),
    ),
  };

  return (
    <script
      type="application/ld+json"
      // Schema.org JSON is safe to inline.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
