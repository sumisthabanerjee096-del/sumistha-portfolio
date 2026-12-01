export const reduced = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () =>
  typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
export const isMobile = () => typeof innerWidth !== "undefined" && innerWidth < 768;
export const cssVar = (n: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(n).trim();
