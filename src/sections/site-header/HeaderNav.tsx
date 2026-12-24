import { useCallback, useEffect, useRef, useState } from 'react';
import type { Link, MenuGroup } from '../../data/site';
import { useDismiss, type DismissReason } from './use-dismiss';

interface Props {
  /** Label of the button that opens the page menu. */
  menuLabel: string;
  /** Columns of the page menu. */
  menu: MenuGroup[];
  /** Links shown in the bar (and in the drawer). */
  links: Link[];
  /** Call to action at the right of the bar (and at the bottom of the drawer). */
  cta: Link | null;
  /** Prefix for the ids of the menu panel and the drawer. */
  idBase: string;
}

/** Below 1024px (Tailwind's `lg`) the burger opens a drawer from the right. */
const isDrawerLayout = () => window.matchMedia('(max-width: 1023.98px)').matches;
/** Delay before a hover-opened menu closes, so the pointer can travel from the trigger to the panel. */
const HOVER_CLOSE_MS = 140;
/** Matches the drawer's slide (duration-350 below). */
const DRAWER_MS = 350;

function prefersReducedMotion(): boolean {
  return navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent-soft,#8aa6f8)';
const barLink = `text-[1rem] leading-[1.7rem] font-light text-(--color-ink-muted,#9ea3bf) no-underline transition-colors duration-200 hover:text-(--color-ink,#ffffff) ${focusRing}`;

/**
 * The header's navigation island.
 * - Desktop (≥1024px): the links, an "Explore" button that opens a morphing
 *   menu panel (it grows out of the button: scale, height and fade together;
 *   opens on hover or click, closes on Escape, outside click or pointer leave)
 *   and the call to action.
 * - Below 1024px: a burger that opens a drawer from the right. The burger
 *   stays above the drawer and turns into a close button; menu columns are
 *   height-animated groups. Escape and link clicks close it and return focus
 *   to the burger.
 * Server-rendered by Astro, so every link is in the HTML without JavaScript.
 */
export default function HeaderNav({ menuLabel, menu, links, cta, idBase }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  /** The menu was opened by hovering, so the first click on the button keeps it open instead of closing it. */
  const openedByHover = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  /** The drawer is in the page (not `hidden`); lags `drawerOpen` while it slides out. */
  const [drawerShown, setDrawerShown] = useState(false);
  /** The drawer has slid in; lags `drawerShown` by two frames so the slide runs. */
  const [drawerIn, setDrawerIn] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(0);

  const panelId = `${idBase}-panel`;
  const drawerId = `${idBase}-drawer`;

  useEffect(() => {
    if (drawerOpen) {
      setDrawerShown(true);
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setDrawerIn(true));
      });
      document.documentElement.style.overflow = 'hidden';
      return () => cancelAnimationFrame(frame);
    }
    setDrawerIn(false);
    document.documentElement.style.overflow = '';
    const timer = window.setTimeout(() => setDrawerShown(false), prefersReducedMotion() ? 0 : DRAWER_MS);
    return () => window.clearTimeout(timer);
  }, [drawerOpen]);

  // Leaving the drawer layout (rotating a tablet, resizing) closes the drawer.
  useEffect(() => {
    const query = window.matchMedia('(max-width: 1023.98px)');
    const onChange = () => {
      if (!query.matches) setDrawerOpen(false);
      else setMenuOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const onDismiss = useCallback((reason: DismissReason) => {
    setMenuOpen(false);
    setDrawerOpen((wasOpen) => {
      if (wasOpen && reason === 'escape') window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }));
      return false;
    });
    if (reason === 'escape') triggerRef.current?.focus({ preventScroll: true });
  }, []);
  useDismiss(menuOpen || drawerOpen, rootRef, onDismiss);

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    if (isDrawerLayout()) return;
    setMenuOpen((open) => {
      if (!open) openedByHover.current = true;
      return true;
    });
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), HOVER_CLOSE_MS);
  };

  const closeDrawerFromLink = () => {
    setDrawerOpen(false);
    window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }));
  };

  return (
    <div ref={rootRef} className="contents">
      {/* Desktop bar: Explore button + links. */}
      <ul className="absolute top-1/2 left-1/2 m-0 flex -translate-1/2 list-none items-center gap-8 p-0 max-lg:hidden" role="list">
        <li className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={panelId}
            onClick={() => {
              if (menuOpen && openedByHover.current) {
                openedByHover.current = false;
                return;
              }
              openedByHover.current = false;
              setMenuOpen(!menuOpen);
            }}
            className={`group/trigger inline-flex cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 ${barLink}`}
          >
            {menuLabel}
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              aria-hidden="true"
              className="transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none"
            >
              <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {/*
            The panel morphs out of the button: it scales from 96% at its top edge,
            its rows grow from 0fr to 1fr and it fades in, all on one curve.
          */}
          <div
            id={panelId}
            data-open={menuOpen ? '' : undefined}
            inert={!menuOpen}
            className="invisible absolute top-[calc(100%_+_1rem)] left-[-1.5rem] z-50 grid w-[44rem] origin-top grid-rows-[0fr] scale-[0.96] rounded-(--radius-panel,1rem) bg-(--color-surface-2,#101636) opacity-0 transition-[grid-template-rows,opacity,scale,visibility] duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] data-open:visible data-open:grid-rows-[1fr] data-open:scale-100 data-open:opacity-100 motion-reduce:transition-none"
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-3 gap-6 p-6">
                {menu.map((group) => (
                  <div key={group.title}>
                    <p className="m-0 mb-3 text-[0.75rem] leading-[1.25rem] font-normal text-(--color-ink-dim,#777e90)">{group.title}</p>
                    <ul className="m-0 grid list-none gap-1 p-0" role="list">
                      {group.links.map((link) => (
                        <li key={link.href + link.label}>
                          <a
                            href={link.href}
                            className={`-mx-2.5 block rounded-[0.5rem] px-2.5 py-1.5 text-[0.9375rem] leading-[1.5rem] font-light text-(--color-ink-muted,#9ea3bf) no-underline transition-colors duration-150 hover:bg-(--color-surface-3,#1a243d) hover:text-(--color-ink,#ffffff) ${focusRing}`}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </li>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={barLink}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {cta && (
        <a
          href={cta.href}
          className={`inline-flex h-[3.6875rem] items-center rounded-(--radius-button,0.75rem) bg-(--color-surface-2,#101636) px-6 text-[1rem] leading-[1.7rem] font-medium whitespace-nowrap text-(--color-ink,#ffffff) no-underline transition-colors duration-200 hover:bg-(--color-surface-3,#1a243d) max-lg:hidden ${focusRing}`}
        >
          {cta.label}
        </a>
      )}

      {/* Burger: stays above the drawer (relative z-50) and closes it. */}
      <button
        ref={burgerRef}
        type="button"
        aria-expanded={drawerOpen}
        aria-controls={drawerId}
        aria-label={drawerOpen ? '关闭菜单' : '打开菜单'}
        onClick={() => setDrawerOpen((open) => !open)}
        className={`group/burger relative z-50 grid size-11 cursor-pointer place-items-center rounded-(--radius-button,0.75rem) border-none bg-transparent p-0 text-(--color-ink,#ffffff) lg:hidden ${focusRing}`}
      >
        <span aria-hidden="true" className="grid w-[1.375rem] gap-[0.4375rem]">
          <span className="block h-[1.5px] rounded-full bg-current transition-transform duration-250 group-aria-expanded/burger:translate-y-[4.25px] group-aria-expanded/burger:rotate-45 motion-reduce:transition-none" />
          <span className="block h-[1.5px] rounded-full bg-current transition-transform duration-250 group-aria-expanded/burger:-translate-y-[4.25px] group-aria-expanded/burger:-rotate-45 motion-reduce:transition-none" />
        </span>
      </button>

      {/* Drawer from the right, with a dimmed page behind it. */}
      <div hidden={!drawerShown} className="contents lg:hidden">
        <div
          aria-hidden="true"
          data-in={drawerIn ? '' : undefined}
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-40 bg-[color-mix(in_srgb,var(--color-bg,#05071a)_70%,transparent)] opacity-0 transition-opacity duration-350 data-in:opacity-100 motion-reduce:transition-none"
        />
        <nav
          id={drawerId}
          aria-label="移动端导航"
          data-in={drawerIn ? '' : undefined}
          className="fixed inset-y-0 right-0 z-40 flex w-[min(22rem,88vw)] translate-x-full flex-col overflow-y-auto bg-(--color-surface-2,#101636) px-5 pt-24 pb-8 transition-transform duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] data-in:translate-x-0 motion-reduce:transition-none"
        >
          <ul className="m-0 grid list-none gap-1 p-0" role="list">
            {menu.map((group, index) => {
              const open = openGroup === index;
              const groupId = `${drawerId}-group-${index}`;
              return (
                <li key={group.title}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={groupId}
                    onClick={() => setOpenGroup(open ? null : index)}
                    className={`group/group flex w-full cursor-pointer items-center justify-between rounded-[0.625rem] border-none bg-transparent px-3 py-3 text-left text-[1.125rem] leading-[1.75rem] font-normal text-(--color-ink,#ffffff) ${focusRing}`}
                  >
                    {group.title}
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="transition-transform duration-250 group-aria-expanded/group:rotate-180 motion-reduce:transition-none">
                      <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div
                    id={groupId}
                    data-open={open ? '' : undefined}
                    inert={!open}
                    className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] data-open:grid-rows-[1fr] motion-reduce:transition-none"
                  >
                    <ul className="m-0 grid list-none overflow-hidden p-0 pl-3" role="list">
                      {group.links.map((link) => (
                        <li key={link.href + link.label}>
                          <a
                            href={link.href}
                            onClick={closeDrawerFromLink}
                            className={`block rounded-[0.5rem] px-3 py-2 text-[1rem] leading-[1.6rem] font-light text-(--color-ink-muted,#9ea3bf) no-underline hover:text-(--color-ink,#ffffff) ${focusRing}`}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeDrawerFromLink}
                  className={`block rounded-[0.625rem] px-3 py-3 text-[1.125rem] leading-[1.75rem] font-normal text-(--color-ink,#ffffff) no-underline ${focusRing}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {cta && (
            <a
              href={cta.href}
              onClick={closeDrawerFromLink}
              className={`mt-6 flex h-[3.6875rem] items-center justify-center rounded-(--radius-button,0.75rem) bg-(--color-accent,#3a6ef2) px-6 text-[1rem] font-medium text-(--color-accent-ink,#ffffff) no-underline ${focusRing}`}
            >
              {cta.label}
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}
