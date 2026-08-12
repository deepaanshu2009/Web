import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "your-project-1",
    // TODO: replace with your real project name
    name: "[YOUR PROJECT NAME]",
    tagline: "What it is, in one line.",
    // TODO: 1–2 sentence description. Be specific.
    description:
      "[YOUR PROJECT DESCRIPTION — what it does, the problem it solves, and the role you played in building it.]",
    // TODO: replace with the real stack
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Postgres"],
    // TODO: replace with the real repo URL
    github: "https://github.com/[YOUR GITHUB USERNAME]/[YOUR PROJECT 1 REPO]",
    // TODO: replace with the real deployed URL
    live: "https://[YOUR PROJECT 1 DOMAIN]",
    status: "shipped",
  },
  {
    slug: "your-project-2",
    name: "[YOUR PROJECT NAME]",
    tagline: "Another one-liner.",
    description:
      "[YOUR PROJECT DESCRIPTION — keep it concrete. Mention users, scale, or impact if you can.]",
    technologies: ["TypeScript", "Node.js", "tRPC", "Prisma"],
    github: "https://github.com/[YOUR GITHUB USERNAME]/[YOUR PROJECT 2 REPO]",
    live: "https://[YOUR PROJECT 2 DOMAIN]",
    status: "shipped",
  },
  {
    slug: "your-project-3",
    name: "[YOUR PROJECT NAME]",
    tagline: "Currently in progress.",
    description:
      "[YOUR PROJECT DESCRIPTION — a work in progress. Be honest about what it is and what is still to come.]",
    technologies: ["TypeScript", "React", "WebSockets", "Edge Functions"],
    github: "https://github.com/[YOUR GITHUB USERNAME]/[YOUR PROJECT 3 REPO]",
    live: "https://[YOUR PROJECT 3 DOMAIN]",
    status: "wip",
  },
];
