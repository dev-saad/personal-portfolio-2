/** The controls that look like buttons. Text links, cards and product tiles are not. */
export function buttonFor(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest<HTMLElement>("a, button, [role=button], input[type=submit]");
  if (!el || el.closest("[data-cursor]")) return null;
  // a product tile is one big link: frame the button drawn inside it
  const inner = el.querySelector<HTMLElement>("[data-frame]");
  if (inner) return inner;
  if (el.querySelector("img, .core-panel")) return null;
  return el.matches('button, input, [class*="rounded-"], [class*="notch"], [class*="bg-accent"], [class*="bg-surface-contrast"]') ? el : null;
}
