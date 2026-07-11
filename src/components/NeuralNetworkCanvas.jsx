import { useEffect, useRef } from 'react'

// Signature element: a quiet, ambient node graph — nodes drift and connect
// when close enough, and lean gently toward the cursor. Represents a network
// of learned connections without being a literal "brain" cliché.
export default function NeuralNetworkCanvas({ parallax = false }) {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    if (!parallax) return
    const el = canvasRef.current
    const onScroll = () => {
      const offset = window.scrollY * 0.08
      el.style.transform = `translateY(${offset}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [parallax])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let width, height, nodes

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const DPR = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * DPR
      canvas.height = height * DPR
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)

      const count = Math.max(28, Math.min(60, Math.floor((width * height) / 22000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.8,
      }))
    }

    function step() {
      ctx.clearRect(0, 0, width, height)
      const linkDist = 130

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy

        const dx = mouse.current.x - n.x
        const dy = mouse.current.y - n.y
        const d2 = dx * dx + dy * dy
        if (d2 < 22000) {
          n.vx += dx * 0.000035
          n.vy += dy * 0.0000035
        }

        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
        n.vx = Math.max(-0.4, Math.min(0.4, n.vx))
        n.vy = Math.max(-0.4, Math.min(0.4, n.vy))
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.5
            ctx.strokeStyle = `rgba(0, 229, 199, ${alpha * 0.35})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0, 229, 199, 0.75)'
        ctx.fill()
      }

      raf = requestAnimationFrame(step)
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.current.x = e.clientX - rect.left
      mouse.current.y = e.clientY - rect.top
    }
    function onMouseLeave() {
      mouse.current.x = -9999
      mouse.current.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.parentElement.addEventListener('mousemove', onMouseMove)
    canvas.parentElement.addEventListener('mouseleave', onMouseLeave)

    if (prefersReducedMotion) {
      step()
      cancelAnimationFrame(raf)
    } else {
      step()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.parentElement?.removeEventListener('mousemove', onMouseMove)
      canvas.parentElement?.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="node-canvas" aria-hidden="true" />
}
