import { useReveal } from '../hooks/useReveal.js'

// Wraps children in a div that fades/slides in once scrolled into view.
// `delay` staggers siblings (in ms), `as` lets you pick the wrapping tag.
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, revealed] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${revealed ? 'reveal--in' : ''} ${className}`}
      style={{ transitionDelay: revealed ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}
