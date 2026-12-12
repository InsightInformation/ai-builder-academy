export type Check = { q: string; o: string[]; a: number; w: string };
export type Page = { t: string; b: string; q: Check };
export type Chapter = { t: string; pg: Page[] };
export type TestQ = { q: string; o: string[]; a: number };
export type Module = { t: string; s: string; ch: Chapter[]; x: TestQ[] };

// What the browser receives: unit-test answers removed.
export type PublicTestQ = { q: string; o: string[] };
export type PublicModule = { t: string; s: string; ch: Chapter[]; x: PublicTestQ[]; locked: boolean };
