import { useEffect, useRef, useState } from 'react'

/**
 * True once the element intersects the viewport (once).
 * Falls back to true if IntersectionObserver is unavailable.
 */
export function useInViewOnce<T extends Element>(rootMargin = '0px 0px -8% 0px', threshold = 0.2) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (inView) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { root: null, rootMargin, threshold },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [inView, rootMargin, threshold])

  return { ref, inView } as const
}
