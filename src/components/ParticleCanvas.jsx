import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    const mouse = { x: -1000, y: -1000, active: false }
    const particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Build particles
    const DENSITY = 0.00012
    const init = () => {
      particles.length = 0
      const count = Math.floor(canvas.width * canvas.height * DENSITY)
      for (let i = 0; i < count; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        particles.push({
          x, y, ox: x, oy: y,
          vx: 0, vy: 0,
          size: Math.random() * 1.5 + 0.4,
          red: Math.random() < 0.15,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }
    init()
    window.addEventListener('resize', init)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left
      const cy = (e.touches ? e.touches[0].clientY : e.clientY) - r.top
      mouse.x = cx; mouse.y = cy; mouse.active = true
    }
    const onLeave = () => { mouse.active = false }
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('touchmove', onMove, { passive: true })
    canvas.addEventListener('mouseleave', onLeave)

    const RADIUS = 160, SPRING = 0.06, DAMP = 0.88, PUSH = 5.5

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Ambient radial glow
      const pulse = Math.sin(t * 0.0005) * 0.03 + 0.06
      const g = ctx.createRadialGradient(
        canvas.width * 0.5, canvas.height * 0.55, 0,
        canvas.width * 0.5, canvas.height * 0.55, canvas.width * 0.7
      )
      g.addColorStop(0, `rgba(255,62,29,${pulse})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        // Mouse repulsion
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < RADIUS && dist > 0.1) {
            const f = ((RADIUS - dist) / RADIUS) * PUSH
            p.vx -= (dx / dist) * f
            p.vy -= (dy / dist) * f
          }
        }
        // Spring back
        p.vx += (p.ox - p.x) * SPRING
        p.vy += (p.oy - p.y) * SPRING
        p.vx *= DAMP; p.vy *= DAMP
        p.x += p.vx; p.y += p.vy

        // Twinkle
        const tw = Math.sin(t * 0.002 + p.phase) * 0.35 + 0.65
        const spd = Math.hypot(p.vx, p.vy)
        const alpha = Math.min(0.15 + spd * 0.06, 0.9) * tw

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.red
          ? `rgba(255,62,29,${alpha * 1.4})`
          : `rgba(255,255,255,${alpha})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('resize', init)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('touchmove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0"
      style={{ opacity: 0.85 }}
    />
  )
}
