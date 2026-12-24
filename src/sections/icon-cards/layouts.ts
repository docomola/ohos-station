/**
 * Complete, literal Tailwind class strings for each layout (content.ts →
 * IconCardsLayout), so Tailwind sees every class. Sizes are px
 * values in rem (16px = 1rem).
 */
import type { IconCardsLayout } from './content';

interface LayoutClasses {
  /** The section's vertical padding. */
  section: string;
  /** Wraps the heading block and the card list. */
  grid: string;
  /** Heading block (title + intro). */
  head: string;
  /** Title size: split 32/44.8px, centred 60/72px (32/48px on phones). */
  title: string;
  /** Intro paragraph width and alignment. */
  intro: string;
  /** The card list. */
  list: string;
}

export const layouts: Record<IconCardsLayout, LayoutClasses> = {
  split: {
    // 130px above, 120px below at 1440; 64px / 48px on phones.
    section: 'pt-16 pb-12 lg:pt-[8.125rem] lg:pb-[7.5rem]',
    // Desktop: a 360px heading column (the intro wraps at 310px), a 32px gap, then the cards from x=392.
    grid: 'grid gap-8 lg:grid-cols-[22.5rem_minmax(0,1fr)] lg:items-center',
    head: 'text-center lg:text-left',
    title: 'text-[2rem] leading-[2.8rem] tracking-[-0.0625rem]',
    intro: 'mx-auto max-w-[30rem] lg:mx-0 lg:max-w-[19.375rem]',
    list: 'grid gap-8 md:grid-cols-2',
  },
  centred: {
    // The heading sits at the top of the section; 120px below the cards at 1440.
    section: 'pt-0 pb-12 lg:pb-[7.5rem]',
    grid: 'grid gap-[3.75rem]',
    head: 'mx-auto max-w-[42.75rem] text-center',
    title: 'text-[2rem] leading-[3rem] tracking-[-0.125rem] md:text-[3.75rem] md:leading-[4.5rem]',
    intro: 'mx-auto',
    list: 'grid gap-8 md:grid-cols-3',
  },
};
