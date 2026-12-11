/**
 * A tilt in whole degrees, between -`range` and `range`, that the same id always gets: prints laid on a table
 * look dropped there, and stay put as others come and go.
 */
export function tiltOf(id: string, range = 4): number {
  const sum = [...id].reduce((total, c) => total + c.charCodeAt(0), 0);
  return ((sum * 37) % (range * 2 + 1)) - range;
}

/** Each card's tilt, in degrees, for a hand of `count` fanned from the middle. */
export const fanOf = (count: number, step = 7) => (i: number) => (i - (count - 1) / 2) * step;
