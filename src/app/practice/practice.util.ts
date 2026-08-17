/** Inclusive range of numbers, in ascending order. Equivalent to `range(from, to + 1)`. */
export function expandRange(from: number, to: number): number[] {
  if (to < from) {
    return [];
  }
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** A shuffled copy. Fisher-Yates, so every ordering is equally likely. */
export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
