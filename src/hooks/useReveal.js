import { useEffect, useRef, useState } from 'react'

// Attaches an IntersectionObserver to the returned ref; once the element
// crosses the viewport threshold it flips `revealed` true and stays true
// (a one-shot reveal, not a toggle, so scrolling back up doesn't replay it).
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px', ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, revealed]
}
