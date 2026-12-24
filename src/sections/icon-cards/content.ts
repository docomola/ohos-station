/**
 * Sample copy and item types for the icon cards section. Replace the copy
 * through the section's props; these defaults only make <IconCards /> render
 * a complete section on its own.
 */

/** Icons drawn in Icon.astro. */
export type IconName = 'flow' | 'shield' | 'star' | 'user' | 'pen' | 'phone' | 'key' | 'download' | 'doc' | 'code';

/** One card: an icon in a round chip, a title and a short text. */
export interface IconCardData {
  /** An icon name from Icon.astro; an unknown name draws the `flow` icon. */
  icon: IconName | (string & {});
  title: string;
  text: string;
}

/**
 * Layouts:
 * - `split`: heading and intro in a narrow left column, the cards to the right (two cards fit);
 * - `centred`: centred heading and intro above a three-column card row.
 */
export type IconCardsLayout = 'split' | 'centred';

export const defaultTitle = 'We Help Your Team Work Better';

export const defaultIntro = 'Clear tools that let people and teams spend their time on the work that matters.';

export const defaultItems: IconCardData[] = [
  {
    icon: 'flow',
    title: 'Simple Workflows',
    text: 'Plan and Share Work Across Teams and Projects with Clear, Easy Tools Everyone Can Use',
  },
  {
    icon: 'shield',
    title: 'Safe by Default',
    text: 'Keep Private Records Protected with Modern Encryption and Layered Access Controls',
  },
];
