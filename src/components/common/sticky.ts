export const BAR_HEIGHT = 68;

/** What stays of a hidden bar: a thin strip between the header and the sheet. */
const HIDDEN_BAR_HEIGHT = 12;

/** Where bars stick: not on phones, and not where height is scarce. */
export const STICKY = "@media (min-width: 600px) and (min-height: 500px)";

/** How far the bar is tucked under the header; the sheet's corners follow it. */
const SHIFT_VARIABLE = "--sticky-bar-shift";

/**
 * Sticks an element `top` pixels from the window's edge, or higher while the
 * bar is hidden. It moves `top` and not a transform, so nothing happens until
 * the element has really reached the header.
 */
export const stickTo = (top: number) => ({
  position: "sticky",
  top: `calc(${top}px - var(${SHIFT_VARIABLE}, 0px))`,
  transition: "top 200ms ease-out",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
});

export function setBarHidden(isHidden: boolean) {
  const { style } = document.documentElement;
  if (isHidden) {
    style.setProperty(SHIFT_VARIABLE, `${BAR_HEIGHT - HIDDEN_BAR_HEIGHT}px`);
  } else {
    style.removeProperty(SHIFT_VARIABLE);
  }
}
