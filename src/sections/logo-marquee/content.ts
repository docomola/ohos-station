/**
 * Sample logos and the original glyph marks of the logo ticker. The names are
 * invented; pass your clients' names (and pick a mark for each) from the page.
 */

export type MarkName = 'spark' | 'node' | 'pinwheel' | 'bars' | 'bolt' | 'cube' | 'stripes' | 'ring' | 'hex' | 'burst' | 'none';

export interface Logo {
  name: string;
  /** Glyph drawn before the name; 'none' shows the wordmark alone. */
  mark?: MarkName;
}

/** Marks used, in order, when a logo is given as a plain name. */
export const markCycle: MarkName[] = ['spark', 'node', 'pinwheel', 'bars', 'none', 'bolt', 'cube', 'stripes', 'ring', 'hex', 'burst'];

export const sampleLogos: Logo[] = [
  { name: 'Brightly', mark: 'spark' },
  { name: 'Corelab', mark: 'node' },
  { name: 'Makerly', mark: 'pinwheel' },
  { name: 'Wavely', mark: 'bars' },
  { name: 'lumen', mark: 'none' },
];
