import type { TimelineEntry } from "@/types/experience";

// TODO: replace the empty arrays below with your real work, education, and
// certifications. Each entry is a `TimelineEntry`. The section renders nothing
// while these arrays are empty, which is fine for a fresh portfolio.

export const experience: TimelineEntry[] = [
  // Example shape (delete this and add your own):
  // {
  //   type: "work",
  //   title: "[YOUR ROLE]",
  //   org: "[YOUR COMPANY]",
  //   location: "[YOUR CITY]",
  //   start: "[YYYY]",
  //   end: "present",
  //   description: [
  //     "[WHAT YOU WORKED ON]",
  //     "[WHAT YOU SHIPPED OR LEARNED]",
  //   ],
  //   tags: ["[TECH]", "[TECH]"],
  // },
];

export const education: TimelineEntry[] = [
  // Example shape (delete this and add your own):
  // {
  //   type: "education",
  //   title: "[YOUR DEGREE / PROGRAM]",
  //   org: "[YOUR SCHOOL]",
  //   start: "[YYYY]",
  //   end: "[YYYY]",
  //   description: ["[RELEVANT COURSEWORK OR ACHIEVEMENT]"],
  // },
];

export const certifications: TimelineEntry[] = [
  // Example shape (delete this and add your own):
  // {
  //   type: "certification",
  //   title: "[YOUR CERTIFICATION]",
  //   org: "[ISSUING BODY]",
  //   start: "[YYYY]",
  //   end: "[YYYY]",
  //   description: [],
  // },
];

export const timeline: TimelineEntry[] = [
  ...experience,
  ...education,
  ...certifications,
].sort((a, b) => (a.start < b.start ? 1 : -1));
