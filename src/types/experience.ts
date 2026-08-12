export type TimelineKind = "work" | "education" | "certification";

export interface TimelineEntry {
  type: TimelineKind;
  title: string;
  org: string;
  location?: string;
  start: string;
  end: string | "present";
  description: string[];
  tags?: string[];
}
