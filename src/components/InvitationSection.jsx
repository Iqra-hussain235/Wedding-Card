import { useRef, useEffect, useState } from 'react'

export default function InvitationSection() {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50, opacity: 0 })

  // 3D tilt with interactive light reflection on mouse move and mobile touch
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handlePointerMove = (e) => {
      const rect = card.getBoundingClientRect()
      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX)
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY)
      if (!clientX || !clientY) return

      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const x = (clientX - centerX) / (rect.width / 2)
      const y = (clientY - centerY) / (rect.height / 2)

      const glareX = ((clientX - rect.left) / rect.width) * 100
      const glareY = ((clientY - rect.top) / rect.height) * 100

      setTilt({
        x: Math.max(-8, Math.min(8, y * -5)),
        y: Math.max(-8, Math.min(8, x * 5)),
        glareX,
        glareY,
        opacity: 0.6
      })
    }

    const handlePointerLeave = () => {
      setTilt((prev) => ({ ...prev, x: 0, y: 0, opacity: 0 }))
    }

    // Gyroscope tilt support for mobile
    const handleDeviceOrientation = (e) => {
      if (e.beta !== null && e.gamma !== null) {
        const tiltX = Math.max(-8, Math.min(8, (e.beta - 45) * 0.25))
        const tiltY = Math.max(-8, Math.min(8, e.gamma * 0.25))
        setTilt({
          x: -tiltX,
          y: tiltY,
          glareX: 50 + tiltY * 3,
          glareY: 50 + tiltX * 3,
          opacity: 0.4
        })
      }
    }

    window.addEventListener('mousemove', handlePointerMove)
    card.addEventListener('mouseleave', handlePointerLeave)
    card.addEventListener('touchmove', handlePointerMove, { passive: true })
    card.addEventListener('touchend', handlePointerLeave)

    if (window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true })
    }

    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
      card.removeEventListener('mouseleave', handlePointerLeave)
      card.removeEventListener('touchmove', handlePointerMove)
      card.removeEventListener('touchend', handlePointerLeave)
      window.removeEventListener('deviceorientation', handleDeviceOrientation)
    }
  }, [])

  return (
    <section className="invitation-section" id="invitation-card-section">
      <div className="section-dark-ambient" />

      {/* Decorative Blush Rose & Golden Mesh Ribbon Accent (inspired by reference photo) */}
      <div className="card-top-accent-rose" aria-hidden="true">
        <RoseRibbonAccentSVG />
      </div>

      <div className="invitation-book-wrapper">
        <div
          ref={cardRef}
          className="royal-wedding-book"
          style={{
            transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          }}
        >
          {/* Dynamic Specular Sheen across Card */}
          <div
            className="book-glare"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 240, 190, 0.22) 0%, rgba(212, 175, 55, 0.06) 45%, transparent 70%)`,
              opacity: tilt.opacity
            }}
          />

          {/* Intricate Laser-Cut Floral Lace Border */}
          <div className="book-outer-lace" />

          {/* Card Header (Compact & Elegant) */}
          <div className="book-header">
            <h3 className="book-bismillah" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </h3>
            <div className="book-header-line">
              <span className="line" />
              <span className="bismillah-sub">Bismillahir Rahmanir Raheem</span>
              <span className="line" />
            </div>
            <p className="book-host-invite">
              <strong>Mr. &amp; Mrs. Haji Shafquat Hussain</strong>
              <span className="host-invite-sub">
                request the pleasure of your company at the Walima celebration of their beloved son
              </span>
            </p>
          </div>

          {/* ========================================================
              TWIN ARCHED PAGES (GROOM & BRIDE SIDE-BY-SIDE)
              Directly inspired by the couple's reference photograph!
             ======================================================== */}
          <div className="book-arches-container">
            {/* Left Arch: Groom */}
            <div className="book-arch-panel groom-panel">
              {/* Pearl Draped Garland around Arch */}
              <PearlArchGarland />

              {/* Pinned Golden Ribbon Bow */}
              <div className="arch-ribbon-bow">
                <span className="ribbon-icon">🎗️</span>
              </div>

              {/* Laser-Cut Inner Gold Frame */}
              <div className="arch-inner-frame">
                <span className="arch-role-badge">THE GROOM</span>
                <h2 className="arch-person-name">
                  <span className="gold-shimmer-text">Er. Anas Pasha</span>
                </h2>
                <div className="arch-divider-gold" />
                <p className="arch-parent-info">
                  S/O MR. SHAFAQUAT HUSSAIN & MRS. REHANA
                  <br />
                  <span className="arch-city">Moradabad</span>
                </p>
              </div>
            </div>

            {/* Central 24K WEDS Emblem Bridge */}
            <div className="book-center-bridge">
              <div className="central-weds-medallion">
                <span className="weds-flourish">✦</span>
                <span className="weds-title">WEDS</span>
                <span className="weds-flourish">✦</span>
              </div>
            </div>

            {/* Right Arch: Bride */}
            <div className="book-arch-panel bride-panel">
              {/* Pearl Draped Garland around Arch */}
              <PearlArchGarland />

              {/* Pinned Golden Ribbon Bow */}
              <div className="arch-ribbon-bow">
                <span className="ribbon-icon">🎗️</span>
              </div>

              {/* Laser-Cut Inner Gold Frame */}
              <div className="arch-inner-frame">
                <span className="arch-role-badge">THE BRIDE</span>
                <h2 className="arch-person-name">
                  <span className="gold-shimmer-text">Adv. Alisha Faiz</span>
                </h2>
                <div className="arch-divider-gold" />
                <p className="arch-parent-info">
                  D/O MR. FAIZ MOHD & MRS. RAZIA SULTAN
                  <br />
                  <span className="arch-city">Afzalgarh </span>
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================
              COMPACT CARD FOOTER (EVENT HIGHLIGHTS & AYAH)
             ======================================================== */}
          <div className="book-footer">
            <div className="book-event-summary">
              <span className="summary-pill">
                <strong>EVENT:</strong> WALIMA
              </span>
              <span className="summary-pill highlight">
                <strong>DATE:</strong> Thursday, 3 December 2026 • 7:00 PM Onwards
              </span>
              <span className="summary-pill">
                <strong>VENUE:</strong> Goel Farms, Moradabad
              </span>
            </div>

            <p className="book-quran-verse">
              "And of His signs is that He created for you from yourselves mates that you may find tranquility in them"
              <span className="verse-ref">— Surah Ar-Rum (30:21) —</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Pearl Garland Draping Around Arches */
function PearlArchGarland() {
  return (
    <div className="pearl-arch-garland" aria-hidden="true">
      <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" className="pearl-arch-svg">
        <path
          d="M 12 170 C 12 60, 40 18, 120 18 C 200 18, 228 60, 228 170"
          fill="none"
          stroke="rgba(212, 175, 55, 0.45)"
          strokeWidth="1.2"
        />
        {/* Render lustrous pearl beads along the arch */}
        {[
          { cx: 12, cy: 165 },
          { cx: 14, cy: 135 },
          { cx: 18, cy: 105 },
          { cx: 28, cy: 75 },
          { cx: 44, cy: 50 },
          { cx: 68, cy: 32 },
          { cx: 94, cy: 22 },
          { cx: 120, cy: 18 },
          { cx: 146, cy: 22 },
          { cx: 172, cy: 32 },
          { cx: 196, cy: 50 },
          { cx: 212, cy: 75 },
          { cx: 222, cy: 105 },
          { cx: 226, cy: 135 },
          { cx: 228, cy: 165 }
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="url(#pearlLuster)" />
            <circle cx={pt.cx - 1.2} cy={pt.cy - 1.2} r="1.5" fill="#FFFFFF" opacity="0.8" />
          </g>
        ))}
        <defs>
          <radialGradient id="pearlLuster" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F5EFE3" />
            <stop offset="90%" stopColor="#D4AF72" />
            <stop offset="100%" stopColor="#9A7B38" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}

/* Floral Rose & Golden Bow Accent (Top Corner of Card) */
function RoseRibbonAccentSVG() {
  return (
    <svg viewBox="0 0 160 85" xmlns="http://www.w3.org/2000/svg">
      {/* Golden mesh ribbon loops */}
      <path d="M80 32 C45 8, 12 18, 28 42 C45 56, 70 42, 80 32 Z" fill="url(#goldLusterRose)" opacity="0.85" />
      <path d="M80 32 C115 8, 148 18, 132 42 C115 56, 90 42, 80 32 Z" fill="url(#goldLusterRose)" opacity="0.85" />
      {/* Rose center petals */}
      <circle cx="80" cy="32" r="15" fill="url(#peachRoseGrad)" />
      <circle cx="80" cy="32" r="9" fill="#E89B9B" />
      <circle cx="80" cy="32" r="4.5" fill="#C25A68" />
      <defs>
        <linearGradient id="goldLusterRose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A8" />
          <stop offset="40%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6B22" />
        </linearGradient>
        <radialGradient id="peachRoseGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFD4D4" />
          <stop offset="60%" stopColor="#F08F9B" />
          <stop offset="100%" stopColor="#A8394C" />
        </radialGradient>
      </defs>
    </svg>
  )
}
