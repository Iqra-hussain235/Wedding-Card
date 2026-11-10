import { useRef, useEffect } from 'react'

export default function GoldenParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let sparklers = []

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const isMobile = window.innerWidth < 768
    const PARTICLE_COUNT = isMobile ? 35 : 65

    class Particle {
      constructor() {
        this.reset()
        this.y = Math.random() * window.innerHeight // initial scatter
      }

      reset() {
        this.x = Math.random() * window.innerWidth
        this.y = window.innerHeight + Math.random() * 30
        this.size = Math.random() * 2.2 + 0.8
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = -Math.random() * 0.45 - 0.15
        this.opacity = Math.random() * 0.5 + 0.2
        this.fadeSpeed = Math.random() * 0.006 + 0.003
        this.growing = true
        this.shimmer = Math.random() * Math.PI * 2
        this.shimmerSpeed = Math.random() * 0.03 + 0.015
        this.hue = Math.random() > 0.4 ? '45' : '40' // golden amber
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.shimmer += this.shimmerSpeed

        if (this.growing) {
          this.opacity += this.fadeSpeed
          if (this.opacity >= 0.8) this.growing = false
        } else {
          this.opacity -= this.fadeSpeed
          if (this.opacity <= 0.08) {
            this.reset()
          }
        }

        // Horizontal drift wrap
        if (this.x < -15) this.x = window.innerWidth + 15
        if (this.x > window.innerWidth + 15) this.x = -15
      }

      draw() {
        const glowMult = 0.75 + 0.25 * Math.sin(this.shimmer)
        const currentOpacity = Math.max(0, this.opacity * glowMult)

        // Outer ambient glow
        const glowRadius = this.size * 4.5
        const grad = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, glowRadius
        )
        grad.addColorStop(0, `hsla(${this.hue}, 80%, 65%, ${currentOpacity * 0.4})`)
        grad.addColorStop(0.5, `hsla(${this.hue}, 70%, 55%, ${currentOpacity * 0.12})`)
        grad.addColorStop(1, 'transparent')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2)
        ctx.fill()

        // Crisp golden center
        ctx.fillStyle = `hsla(${this.hue}, 90%, 85%, ${currentOpacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    class Sparkler {
      constructor(x, y) {
        this.x = x
        this.y = y
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 2 + 0.5
        this.vx = Math.cos(angle) * speed
        this.vy = Math.sin(angle) * speed
        this.life = 1
        this.decay = Math.random() * 0.03 + 0.02
        this.size = Math.random() * 2 + 1
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        this.life -= this.decay
      }
      draw() {
        if (this.life <= 0) return
        ctx.fillStyle = `rgba(245, 215, 127, ${this.life})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Touch / pointer interaction
    const handlePointerMove = (e) => {
      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX)
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY)
      if (clientX && clientY && Math.random() > 0.4) {
        sparklers.push(new Sparkler(clientX, clientY))
        if (sparklers.length > 30) sparklers.shift()
      }
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })
    window.addEventListener('touchmove', handlePointerMove, { passive: true })

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle())
    }

    function animate() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      if (!prefersReducedMotion) {
        particles.forEach(p => {
          p.update()
          p.draw()
        })
        for (let i = sparklers.length - 1; i >= 0; i--) {
          const s = sparklers[i]
          s.update()
          s.draw()
          if (s.life <= 0) sparklers.splice(i, 1)
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('touchmove', handlePointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" />
}
