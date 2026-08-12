export type SkillIconName =
  | "Code2"
  | "Code"
  | "Terminal"
  | "Braces"
  | "Hash"
  | "Database"
  | "Server"
  | "Cloud"
  | "Container"
  | "GitBranch"
  | "GitMerge"
  | "Github"
  | "Figma"
  | "Boxes"
  | "Cpu"
  | "Layers"
  | "Workflow"
  | "Zap"
  | "Wrench"
  | "Settings"
  | "Package"
  | "Sparkles"
  | "FileCode2"
  | "PaintBucket"
  | "Wind"
  | "Type"
  | "Feather"
  | "Atom"
  | "Triangle"
  | "Hexagon";

export interface Skill {
  name: string;
  icon?: SkillIconName;
  /** 1 = exposure, 3 = confident. Honest self-rating. */
  level?: 1 | 2 | 3;
}
