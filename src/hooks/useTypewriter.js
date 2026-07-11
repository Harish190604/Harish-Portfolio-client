import { useEffect, useState } from 'react'

// Cycles through a list of phrases, typing and deleting them character by
// character — classic terminal-cursor effect, used sparingly (one line).
export function useTypewriter(phrases, { typeSpeed = 55, deleteSpeed = 30, pause = 1600 } = {}) {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(phrases[0])
      return
    }

    const current = phrases[phraseIndex % phrases.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setPhraseIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        const next = deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1)
        setText(next)
      }, deleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, phraseIndex, phrases, typeSpeed, deleteSpeed, pause])

  return text
}
