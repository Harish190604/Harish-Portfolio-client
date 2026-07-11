import { useEffect, useState } from 'react'

const LINES = [
  'booting portfolio.sys …',
  'loading models: ml, dl, nlp, cv …',
  'connecting neural pathways …',
  'ready.',
]

// A brief terminal-style boot sequence that plays once per session on
// first load, then hands off to the real page. Skippable, respects
// reduced-motion, and never replays on soft navigation within the SPA.
export default function BootSequence({ onDone }) {
  const [visible, setVisible] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const alreadyBooted = sessionStorage.getItem('booted')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (alreadyBooted || reduced) {
      onDone()
      return
    }
    setVisible(true)
  }, [onDone])

  useEffect(() => {
    if (!visible) return
    if (lineIndex >= LINES.length) {
      const t = setTimeout(finish, 500)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setLineIndex((i) => i + 1), 420)
    return () => clearTimeout(t)
  }, [visible, lineIndex])

  function finish() {
    setLeaving(true)
    sessionStorage.setItem('booted', '1')
    setTimeout(onDone, 420)
  }

  if (!visible) return null

  return (
    <div className={`boot ${leaving ? 'boot--out' : ''}`} role="status" aria-live="polite">
      <div className="boot__panel">
        {LINES.slice(0, lineIndex + 1).map((line, i) => (
          <p key={line} className="boot__line">
            <span className="boot__prompt">$</span> {line}
            {i === lineIndex && <span className="boot__cursor" />}
          </p>
        ))}
      </div>
      <button className="boot__skip" onClick={finish}>
        skip →
      </button>
    </div>
  )
}
