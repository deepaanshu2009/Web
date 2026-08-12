export interface AboutData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export const about: AboutData = {
  eyebrow: "About",
  title: "A short, honest introduction.",
  // TODO: replace each paragraph with your own copy
  paragraphs: [
    "[YOUR SHORT BIO PARAGRAPH 1 — who you are, what you do, and the kind of work you care about. Two or three sentences is plenty.]",
    "[YOUR SHORT BIO PARAGRAPH 2 — what you are currently focused on, and what you would love to work on next.]",
  ],
  // TODO: replace with real, honest numbers
  highlights: [
    { label: "Years building", value: "[X]+" },
    { label: "Side projects shipped", value: "[X]" },
    { label: "Currently based in", value: "[YOUR CITY]" },
    { label: "Looking for", value: "[YOUR GOAL]" },
  ],
};
