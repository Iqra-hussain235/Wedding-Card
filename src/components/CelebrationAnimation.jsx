import { useEffect, useRef, useCallback, forwardRef, useImperativeHandle } from 'react'

const CelebrationAnimation = forwardRef(function CelebrationAnimation(_, ref) {
  const canvasRef = useRef(null)
  const animIdRef = useRef(null)
  const particlesRef = useRef([])

  const fire = useCallback((particleCount = 90) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = window.innerWidth
    const h = window.innerHeight

    // Generate confetti & rose petals & gold stars
    const colors = [
      { fill: '#D4AF37', border: '#FFF2A8' }, // 24K Gold
      { fill: '#F5D77F', border: '#FFE599' }, // Pale Gold
      { fill: '#E8A598', border: '#FFC8BD' }, // Blush Rose Petal
      { fill: '#D46A6A', border: '#FF9494' }, // Deep Rose
      { fill: '#FFFDF8', border: '#D4AF37' }, // Pearl White
      { fill: '#C5A059', border: '#8A6D3B' }  // Antique Bronze
    ]

    for (let i = 0; i < particleCount; i++) {
      const isPetal = Math.random() > 0.65
      const isRibbon = !isPetal && Math.random() > 0.5
      const color = colors[Math.floor(Math.random() * colors.length)]

      // Launch from both bottom corners and center
      const spawnX = w * (0.2 + Math.random() * 0.6)
      const spawnY = h * 0.65

      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4
      const speed = Math.random() * 14 + 10

      particlesRef.current.push({
        x: spawnX,
        y: spawnY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.35,
        friction: 0.98,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
        w: isPetal ? Math.random() * 12 + 10 : (isRibbon ? Math.random() * 18 + 8 : Math.random() * 8 + 6),
        h: isPetal ? Math.random() * 16 + 12 : (isRibbon ? Math.random() * 5 + 3 : Math.random() * 8 + 6),
        color,
        isPetal,
        isRibbon,
        life: 1,
        decay: Math.random() * 0.007 + 0.004,
        oscillation: Math.random() * Math.PI * 2,
        oscillationSpeed: Math.random() * 0.06 + 0.03
      })
    }
  }, [])

  useImperativeHandle(ref, () => ({
    fire
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      const particles = particlesRef.current
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.vx *= p.friction
        p.vy *= p.friction
        p.vy += p.gravity
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.oscillation += p.oscillationSpeed
        p.x += Math.sin(p.oscillation) * 1.2
        p.life -= p.decay

        if (p.life <= 0 || p.y > window.innerHeight + 50) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = Math.max(0, p.life)

        if (p.isPetal) {
          // Draw delicate soft rose petal
          ctx.beginPath()
          ctx.ellipse(0, 0, p.w / 2, p.h / 2, Math.PI / 4, 0, Math.PI * 2)
          ctx.fillStyle = p.color.fill
          ctx.fill()
          ctx.strokeStyle = p.color.border
          ctx.lineWidth = 0.5
          ctx.stroke()
        } else if (p.isRibbon) {
          // Draw metallic gold confetti streamer
          ctx.fillStyle = p.color.fill
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
          ctx.strokeStyle = p.color.border
          ctx.lineWidth = 0.5
          ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h)
        } else {
          // Sparkling star / diamond
          ctx.beginPath()
          ctx.moveTo(0, -p.h / 2)
          ctx.lineTo(p.w / 2, 0)
          ctx.lineTo(0, p.h / 2)
          ctx.lineTo(-p.w / 2, 0)
          ctx.closePath()
          ctx.fillStyle = p.color.fill
          ctx.fill()
        }

        ctx.restore()
      }

      animIdRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animIdRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999
      }}
    />
  )
})

export default CelebrationAnimation

