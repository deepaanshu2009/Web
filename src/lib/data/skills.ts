import type { Skill } from "@/types/skill";

export interface SkillGroups {
  languages: Skill[];
  frontend: Skill[];
  backend: Skill[];
  tools: Skill[];
}

// TODO: replace these with the languages you actually use. Honest self-rating only.
const languages: Skill[] = [
  { name: "TypeScript", icon: "Code2", level: 3 },
  { name: "JavaScript", icon: "Braces", level: 3 },
  { name: "Python", icon: "Terminal", level: 2 },
  { name: "HTML / CSS", icon: "Hash", level: 3 },
  { name: "SQL", icon: "Database", level: 2 },
];

// TODO: replace with the frameworks/libraries you actually use day to day.
const frontend: Skill[] = [
  { name: "React", icon: "Atom", level: 3 },
  { name: "Next.js", icon: "Triangle", level: 3 },
  { name: "Tailwind CSS", icon: "Wind", level: 3 },
  { name: "Framer Motion", icon: "Sparkles", level: 2 },
  { name: "Accessibility", icon: "Feather", level: 2 },
];

// TODO: replace with the server / API work you actually do.
const backend: Skill[] = [
  { name: "Node.js", icon: "Server", level: 3 },
  { name: "REST APIs", icon: "Workflow", level: 3 },
  { name: "PostgreSQL", icon: "Database", level: 2 },
  { name: "Edge / Serverless", icon: "Cloud", level: 2 },
  { name: "Auth (OAuth, JWT)", icon: "Cpu", level: 2 },
];

// TODO: replace with the tooling that actually sits in your day.
const tools: Skill[] = [
  { name: "Git", icon: "GitBranch", level: 3 },
  { name: "GitHub", icon: "Github", level: 3 },
  { name: "Docker", icon: "Container", level: 2 },
  { name: "Figma", icon: "Figma", level: 2 },
  { name: "VS Code", icon: "FileCode2", level: 3 },
  { name: "Linear", icon: "Boxes", level: 2 },
];

export const skillGroups: SkillGroups = { languages, frontend, backend, tools };
