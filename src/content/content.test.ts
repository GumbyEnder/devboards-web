import { describe, expect, it } from 'vitest'
import { CHANGELOG } from './changelog'
import { COMPARE_INTRO, COMPARE_ROWS } from './compare'
import {
  APP_VIEWS,
  BETA_LINE,
  FOOTER_PRODUCT_LINKS,
  HARNESS_CARDS,
  QUICKSTART_STEPS,
  SHIPPED_NOW,
} from '../lib/constants'
import { pathToRoute, routeDocumentMeta } from '../lib/routes'

describe('changelog surface', () => {
  it('has initial dated entries with bodies', () => {
    expect(CHANGELOG.length).toBeGreaterThanOrEqual(2)
    for (const e of CHANGELOG) {
      expect(e.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(e.title.trim().length).toBeGreaterThan(3)
      expect(e.body.trim().length).toBeGreaterThan(20)
    }
  })

  it('is linked from footer product links', () => {
    expect(FOOTER_PRODUCT_LINKS.some((l) => l.href === '/changelog' && l.label === 'Changelog')).toBe(
      true,
    )
  })
})

describe('compare page content', () => {
  it('is honest multi-column comparison with SEO meta', () => {
    expect(COMPARE_INTRO.title.toLowerCase()).toContain('dev boards')
    expect(COMPARE_ROWS.length).toBeGreaterThanOrEqual(5)
    for (const row of COMPARE_ROWS) {
      expect(row.dimension.length).toBeGreaterThan(2)
      expect(row.devBoards.length).toBeGreaterThan(5)
      expect(row.linearAgents.length).toBeGreaterThan(5)
      expect(row.slackOps.length).toBeGreaterThan(5)
    }
    const meta = routeDocumentMeta(pathToRoute('/compare'))
    expect(meta.title.toLowerCase()).toMatch(/compare|vs/)
    expect(meta.description.length).toBeGreaterThan(40)
  })

  it('is linked from footer', () => {
    expect(FOOTER_PRODUCT_LINKS.some((l) => l.href === '/compare')).toBe(true)
  })
})

describe('marketing readiness content', () => {
  it('exposes quickstart, harness cards, app views, and beta line', () => {
    expect(QUICKSTART_STEPS.length).toBe(4)
    expect(HARNESS_CARDS.length).toBeGreaterThanOrEqual(4)
    for (const h of HARNESS_CARDS) {
      expect(h.name.length).toBeGreaterThan(1)
      expect(h.how.length).toBeGreaterThan(10)
      expect(h.href.length).toBeGreaterThan(1)
    }
    expect([...APP_VIEWS]).toEqual([
      'Board',
      'Live',
      'Calls',
      'Agents',
      'Protocol',
      'Analytics',
      'Journal',
    ])
    expect(SHIPPED_NOW.length).toBeGreaterThanOrEqual(5)
    expect(HARNESS_CARDS.some((h) => h.name === 'MCP' && /stdio|mcp/i.test(h.how))).toBe(true)
    expect(BETA_LINE.toLowerCase()).toMatch(/beta/)
    expect(BETA_LINE.toLowerCase()).toMatch(/seat/)
    expect(BETA_LINE.toLowerCase()).toMatch(/0\.x/)
  })

  it('links protocol route from footer', () => {
    expect(FOOTER_PRODUCT_LINKS.some((l) => l.href === '/protocol')).toBe(true)
  })
})
