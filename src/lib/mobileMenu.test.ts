import { describe, expect, it } from 'vitest'
import { getFocusableElements, shouldCloseOnKey, trapFocusTarget } from './mobileMenu'

function mount(html: string): HTMLElement {
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.appendChild(root)
  return root
}

describe('mobileMenu focus helpers', () => {
  it('lists focusable anchors and buttons, skips disabled and negative tabindex', () => {
    const root = mount(`
      <a href="#a">A</a>
      <button type="button">B</button>
      <button type="button" disabled>C</button>
      <a href="#d" tabindex="-1">D</a>
      <span>not</span>
    `)
    const items = getFocusableElements(root)
    expect(items.map((el) => el.textContent?.trim())).toEqual(['A', 'B'])
    root.remove()
  })

  it('traps Tab from last to first and Shift+Tab from first to last', () => {
    const root = mount(`
      <a href="#1" id="f">First</a>
      <a href="#2" id="m">Mid</a>
      <a href="#3" id="l">Last</a>
    `)
    const first = root.querySelector('#f')!
    const last = root.querySelector('#l')!
    expect(trapFocusTarget(root, last, false)).toBe(first)
    expect(trapFocusTarget(root, first, true)).toBe(last)
    expect(trapFocusTarget(root, first, false)).toBe(null)
    root.remove()
  })

  it('closes on Escape only', () => {
    expect(shouldCloseOnKey('Escape')).toBe(true)
    expect(shouldCloseOnKey('Esc')).toBe(true)
    expect(shouldCloseOnKey('Enter')).toBe(false)
    expect(shouldCloseOnKey('Tab')).toBe(false)
  })
})
