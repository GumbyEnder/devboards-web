import { describe, expect, it } from 'vitest'
import { pathToRoute, routeDocumentMeta, routeToPath } from './routes'

describe('routes', () => {
  it('maps paths to routes and back', () => {
    expect(pathToRoute('/')).toBe('home')
    expect(pathToRoute('/changelog')).toBe('changelog')
    expect(pathToRoute('/changelog/')).toBe('changelog')
    expect(pathToRoute('/compare')).toBe('compare')
    expect(pathToRoute('/protocol')).toBe('protocol')
    expect(pathToRoute('/playground')).toBe('playground')
    expect(pathToRoute('/pricing')).toBe('pricing')
    expect(pathToRoute('/unknown')).toBe('not-found')
    expect(pathToRoute('/unknown/')).toBe('not-found')
    expect(routeToPath('changelog')).toBe('/changelog')
    expect(routeToPath('compare')).toBe('/compare')
    expect(routeToPath('protocol')).toBe('/protocol')
    expect(routeToPath('playground')).toBe('/playground')
    expect(routeToPath('pricing')).toBe('/pricing')
    expect(routeToPath('home')).toBe('/')
  })

  it('sets SEO title and description for content routes', () => {
    const c = routeDocumentMeta('compare')
    expect(c.title.toLowerCase()).toMatch(/vs|compare/)
    expect(c.description.length).toBeGreaterThan(40)
    const ch = routeDocumentMeta('changelog')
    expect(ch.title.toLowerCase()).toContain('changelog')
    expect(ch.description.length).toBeGreaterThan(20)
    const p = routeDocumentMeta('protocol')
    expect(p.title.toLowerCase()).toContain('protocol')
    expect(p.description.toLowerCase()).toMatch(/poll|claim/)
  })
})
