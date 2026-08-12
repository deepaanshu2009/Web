export interface NowData {
  intro: string;
  building: string[];
  learning: string[];
  exploring: string[];
}

export const now: NowData = {
  intro:
    "A living list of what is currently on my desk, my screen, and my mind. Updated as it changes.",
  // TODO: replace with what you are actually working on
  building: [
    "[YOUR CURRENTLY BUILDING — a side project, a tool, a system, a piece of writing]",
    "[YOUR CURRENTLY BUILDING — keep it concrete; one item is enough]",
  ],
  // TODO: replace with what you are actually learning
  learning: [
    "[YOUR CURRENTLY LEARNING — a book, a course, a paper, a new language]",
    "[YOUR CURRENTLY LEARNING — a second item, or remove this line]",
  ],
  // TODO: replace with what you are poking at for fun
  exploring: [
    "[YOUR CURRENTLY EXPLORING — something outside your usual stack]",
    "[YOUR CURRENTLY EXPLORING — a second item, or remove this line]",
  ],
};
