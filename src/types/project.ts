export type ProjectStatus = "wip" | "shipped" | "archived";

export interface Project {
  slug: string;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  live: string;
  status: ProjectStatus;
  /** Optional short tagline shown above the project name. */
  tagline?: string;
}
