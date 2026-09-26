/** Focusable selectors inside the mobile menu panel. */
export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Return tabbable elements in document order inside `root`.
 * Filters out elements that are disabled or have tabindex="-1".
 */
export function getFocusableElements(root: ParentNode): HTMLElement[] {
  const nodes = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
  return nodes.filter((el) => {
    if (el.hasAttribute('disabled')) return false
    if (el.getAttribute('aria-hidden') === 'true') return false
    if (el.tabIndex < 0) return false
    return true
  })
}

/**
 * Given the currently focused element and a Tab delta (+1 / -1),
 * return the next element that should receive focus (circular trap).
 * Returns null if there are no focusables.
 */
export function trapFocusTarget(
  root: ParentNode,
  active: Element | null,
  shiftKey: boolean,
): HTMLElement | null {
  const items = getFocusableElements(root)
  if (items.length === 0) return null
  const first = items[0]!
  const last = items[items.length - 1]!
  if (!active || !root.contains(active)) {
    return shiftKey ? last : first
  }
  if (!shiftKey && active === last) return first
  if (shiftKey && active === first) return last
  return null // browser default within list
}

/** Whether Escape should close the menu. */
export function shouldCloseOnKey(key: string): boolean {
  return key === 'Escape' || key === 'Esc'
}
