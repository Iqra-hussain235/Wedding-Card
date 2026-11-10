import { useState, useRef } from 'react'

export default function WelcomeSection({ envelopeOpened, onOpenEnvelope, onTriggerCelebration }) {
  const [opening, setOpening] = useState(false)
  const isOpened = opening || envelopeOpened

  const handleOpen = () => {
    if (isOpened) return
    setOpening(true)

    // Trigger celebratory confetti and rose petals
    if (onTriggerCelebration) {
      onTriggerCelebration()
      // Fire second celebratory burst after doors open
      setTimeout(() => onTriggerCelebration(), 700)
    }

    // Call parent handler to begin music and unveil rest of site
    setTimeout(() => {
      onOpenEnvelope()
    }, 1100)
  }

  return (
    <section className={`welcome-section ${isOpened ? 'is-opened' : ''}`}>
      {/* Background Islamic Ambient Glow & Pattern */}
      <div className="welcome-bg-glow" />
      <div className="welcome-bg-pattern" />

      {/* Hanging Royal Lanterns */}
      <div className="lantern-container" aria-hidden="true">
        <LanternSVG className="lantern lantern-left" delay="0s" />
        <LanternSVG className="lantern lantern-right" delay="1s" />
        <LanternSVG className="lantern lantern-left-2" delay="0.5s" />
        <LanternSVG className="lantern lantern-right-2" delay="1.5s" />
      </div>

      <div className="welcome-content">
        {/* Bismillah */}
        <p className="bismillah-text" lang="ar" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <p className="bismillah-translation">
          In the Name of Allah, the Most Beneficent, the Most Merciful
        </p>

        <div className="royal-divider">
          <span className="divider-line" />
          <span className="divider-star">✦ ﷽ ✦</span>
          <span className="divider-line" />
        </div>

        <span className="welcome-tag">WALIMA CELEBRATION</span>
        <h2 className="invited-text">You Are Cordially Invited</h2>
        <p className="invited-names-preview">The Wedding Reception of Anas &amp; Alisha</p>

        {/* ============================================================
            ROYAL GATEFOLD UNBOXING EXPERIENCE (NO WEIRD FLAP!)
           ============================================================ */}
        <div className="folio-stage-wrapper">
          <div
            className={`royal-folio ${isOpened ? 'unfolded' : ''}`}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Click to open royal invitation"
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen()}
          >
            {/* Inner Revealed Card (rises smoothly up when opened) */}
            <div className="folio-inner-card">
              <div className="inner-card-pearl-border" />
              <div className="inner-card-gold-frame">
                <span className="inner-card-bismillah">بِسْمِ اللَّهِ</span>
                <span className="inner-card-sub">With the blessings of Allah Almighty</span>
                <h3 className="inner-card-couple">
                  Er. Anas Pasha
                  <span className="inner-weds-badge">WEDS</span>
                  Adv. Alisha Faiz
                </h3>
                <p className="inner-card-date">Thursday, 3 December 2026</p>
                <span className="inner-card-venue">Goel Farms, Moradabad</span>
              </div>
            </div>

            {/* Left Gatefold Door */}
            <div className="folio-door folio-door-left">
              <div className="door-velvet">
                <div className="door-pattern" />
                <div className="door-gold-border" />
                <div className="door-corner-ornament top-left" />
                <div className="door-corner-ornament bottom-left" />
                <div className="door-spine" />
                <span className="door-monogram-initial">A</span>
              </div>
            </div>

            {/* Right Gatefold Door */}
            <div className="folio-door folio-door-right">
              <div className="door-velvet">
                <div className="door-pattern" />
                <div className="door-gold-border" />
                <div className="door-corner-ornament top-right" />
                <div className="door-corner-ornament bottom-right" />
                <div className="door-spine" />
                <span className="door-monogram-initial">A</span>
              </div>
            </div>

            {/* Central 24K Golden Wax Seal & Ribbon (Parts gracefully when clicked) */}
            <div className={`folio-seal-lock ${isOpened ? 'unlocked' : ''}`}>
              <div className="seal-ribbon ribbon-left" />
              <div className="seal-ribbon ribbon-right" />
              
              <div className="golden-wax-seal">
                <div className="seal-outer-bezel">
                  <div className="seal-core">
                    <span className="seal-text-top">ROYAL WALIMA</span>
                    <div className="seal-flower-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2C12 5 15 8 15 10C15 11.5 13.5 12 12 12C10.5 12 9 11.5 9 10C9 8 12 2 12 2Z" />
                        <path d="M12 22C12 19 15 16 15 14C15 12.5 13.5 12 12 12C10.5 12 9 12.5 9 14C9 16 12 22 12 22Z" />
                        <path d="M2 12C5 12 8 15 10 15C11.5 15 12 13.5 12 12C12 10.5 11.5 9 10 9C8 9 2 12 2 12Z" />
                        <path d="M22 12C19 12 16 15 14 15C12.5 15 12 13.5 12 12C12 10.5 12.5 9 14 9C16 9 22 12 22 12Z" />
                      </svg>
                    </div>
                    <span className="seal-monogram">A &amp; A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        {!envelopeOpened && (
          <div className="welcome-action-wrap">
            <button className="open-invitation-btn" onClick={handleOpen}>
              <span className="btn-shimmer" />
              <span className="btn-sparkle">✨</span>
              <span className="btn-label">Open Royal Invitation</span>
              <span className="btn-sparkle">✨</span>
            </button>
            <p className="open-hint">Tap folio or button to unveil with celebration</p>
          </div>
        )}
      </div>
    </section>
  )
}

function LanternSVG({ className, delay }) {
  return (
    <div className={className} style={{ animationDelay: delay }}>
      <svg viewBox="0 0 34 90" xmlns="http://www.w3.org/2000/svg">
        <line x1="17" y1="0" x2="17" y2="24" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
        <path d="M11 24 L23 24 L21 28 L13 28 Z" fill="#D4AF37" />
        <path d="M9 28 L25 28 L22 34 L12 34 Z" fill="#9A7B38" />
        <path d="M10 34 Q6 54 11 68 L23 68 Q28 54 24 34 Z" fill="#131920" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="17" cy="52" r="7" fill="url(#lanternFlame)" />
        <circle cx="17" cy="52" r="3" fill="#FFF2A8" />
        <path d="M12 68 L22 68 L19 72 L15 72 Z" fill="#D4AF37" />
        <path d="M16 72 L18 72 L17 80 Z" fill="#9A7B38" />
        <defs>
          <radialGradient id="lanternFlame" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFAA33" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}
