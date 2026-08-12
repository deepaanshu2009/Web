export type SocialKind = "github" | "linkedin" | "x" | "email" | "website";

export interface Social {
  kind: SocialKind;
  label: string;
  href: string;
}
