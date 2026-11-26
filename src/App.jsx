import { useState, useEffect, useCallback, useRef } from 'react'
import LoadingScreen from './components/LoadingScreen'
import GoldenParticles from './components/GoldenParticles'
import CelebrationAnimation from './components/CelebrationAnimation'
import WelcomeSection from './components/WelcomeSection'
import InvitationSection from './components/InvitationSection'
import EventSection from './components/EventSection'
import LocationSection from './components/LocationSection'
import ClosingSection from './components/ClosingSection'
import MusicControl from './components/MusicControl'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const contentRef = useRef(null)
  const musicRef = useRef(null)
  const celebrationRef = useRef(null)

  useEffect(() => {
    const fontCheck = document.fonts?.ready || Promise.resolve()
    fontCheck.then(() => {
      setTimeout(() => setIsLoading(false), 1400)
    })
  }, [])

  const triggerCelebration = useCallback(() => {
    if (celebrationRef.current) {
      celebrationRef.current.fire(110)
    }
  }, [])

  const handleOpenEnvelope = useCallback(() => {
    setEnvelopeOpened(true)

    // Fire celebratory shower of golden confetti & rose petals
    triggerCelebration()

    // Automatically start the naat / music upon user gesture
    if (musicRef.current) {
      musicRef.current.play()
    }

    // Unfold rest of the page smoothly
    setTimeout(() => {
      setShowContent(true)
    }, 900)

    // Smooth cinematic scroll down to invitation card
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 1500)
  }, [triggerCelebration])

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <CelebrationAnimation ref={celebrationRef} />

      <div className="app-container dark-theme">
        <GoldenParticles />

        <WelcomeSection
          envelopeOpened={envelopeOpened}
          onOpenEnvelope={handleOpenEnvelope}
          onTriggerCelebration={triggerCelebration}
        />

        <div ref={contentRef} className="invitation-main-flow">
          {showContent && (
            <>
              <InvitationSection />

              {/* Floating Celebration Trigger Pill */}
              <div className="celebrate-pill-wrapper">
                <button
                  className="celebrate-pill-btn"
                  onClick={() => triggerCelebration()}
                  title="Celebrate with rose petals and confetti"
                >
                  <span>🎉</span> Shower Blessings &amp; Duas <span>✨</span>
                </button>
              </div>

              <EventSection />
              <LocationSection />
              <ClosingSection />

              <footer className="footer dark-footer">
                <div className="card-divider-ornament">
                  <span className="divider-line" />
                  <span className="divider-diamond">✦</span>
                  <span className="divider-line" />
                </div>
                <p className="footer-title">THE WALIMA RECEPTION OF</p>
                <p className="footer-names">Er. Anas Pasha &amp; Adv. Alisha Faiz</p>
                <p className="footer-venue">Goel Farms, Moradabad • 3 December 2026</p>
                <p className="footer-contact">RSVP &amp; Inquiries: +91 7830599988</p>
                <p className="footer-crafted">Made by Shafquat Hussain daughter &amp;
                  if u wnt to collaborate, reach out at iqrah7085@gmail.com</p>
              </footer>
            </>
          )}
        </div>

        <MusicControl ref={musicRef} />
      </div>
    </>
  )
}

export default App
