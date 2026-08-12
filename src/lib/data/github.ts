export interface ContributionWeek {
  /** ISO date of the start of the week (Monday). */
  weekStart: string;
  /** Number of commits in that week. */
  commits: number;
}

export interface RepoHighlight {
  name: string;
  description: string;
  stars: number;
  language: string;
}

export interface GithubData {
  username: string;
  totalContributions: number;
  weeks: ContributionWeek[];
  topRepos: RepoHighlight[];
}

const today = new Date();
function startOfWeek(d: Date): Date {
  const day = d.getDay();
  const diff = (day + 6) % 7; // Monday = 0
  const out = new Date(d);
  out.setDate(d.getDate() - diff);
  out.setHours(0, 0, 0, 0);
  return out;
}

// Build 26 empty weeks ending this week.
// TODO: replace these with real data from the GitHub API
// (e.g. POST /graphql with contributionCalendar query), or wire to a public
// source like https://github-contributions.vercel.app — but never fabricate
// numbers.
const weeks: ContributionWeek[] = Array.from({ length: 26 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() - (25 - i) * 7);
  const monday = startOfWeek(d);
  return {
    weekStart: monday.toISOString().slice(0, 10),
    commits: 0,
  };
});

export const github: GithubData = {
  // TODO: replace with your real GitHub username
  username: "[YOUR GITHUB USERNAME]",
  // TODO: replace with your real last-12-month contribution count
  totalContributions: 0,
  weeks,
  // TODO: replace with your real top repos (or wire to a script that pulls
  // from the GitHub API). Never invent stars or popularity.
  topRepos: [
    { name: "[YOUR REPO]", description: "[ONE-LINE DESCRIPTION]", stars: 0, language: "TypeScript" },
    { name: "[YOUR REPO]", description: "[ONE-LINE DESCRIPTION]", stars: 0, language: "Python" },
  ],
};
