import { useState, useEffect } from 'react'

const WALIMA_DATE = new Date('2026-12-03T19:00:00+05:30')

function getTimeRemaining() {
  const now = new Date()
  const diff = WALIMA_DATE - now

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    past: false,
  }
}

export default function EventSection() {
  const [time, setTime] = useState(getTimeRemaining)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="event-section" id="event-details-section">
      <div className="section-dark-ambient" />

      <div className="event-content-wrapper">
        <div className="event-section-header">
          <span className="gold-sub-tag">INSHA'ALLAH</span>
          <h2 className="event-section-title">Program &amp; Schedule</h2>
          <div className="card-divider-ornament">
            <span className="divider-line" />
            <span className="divider-diamond">◆</span>
            <span className="divider-line" />
          </div>
        </div>

        <div className="event-royal-card">
          <div className="event-card-glow" />
          <div className="event-badge-wrap">
            <span className="event-type-badge">THE WALIMA RECEPTION</span>
          </div>

          <div className="event-details-grid">
            {/* Date Card */}
            <div className="event-detail-item">
              <div className="event-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="18" rx="3" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <circle cx="12" cy="15" r="1.5" fill="#D4AF37" />
                </svg>
              </div>
              <div className="event-detail-info">
                <span className="detail-label">DAY &amp; DATE</span>
                <h4 className="detail-value">Thursday</h4>
                <p className="detail-sub">3 December 2026</p>
              </div>
            </div>

            {/* Time Card */}
            <div className="event-detail-item">
              <div className="event-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
              </div>
              <div className="event-detail-info">
                <span className="detail-label">TIME</span>
                <h4 className="detail-value">7:00 PM</h4>
                <p className="detail-sub">Onwards into the night</p>
              </div>
            </div>

            {/* Venue Card */}
            <div className="event-detail-item">
              <div className="event-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className="event-detail-info">
                <span className="detail-label">VENUE</span>
                <h4 className="detail-value">Goel Farms</h4>
                <p className="detail-sub">Moradabad, UP</p>
              </div>
            </div>
          </div>

          {/* Live Countdown Timer */}
          <div className="countdown-wrapper">
            <p className="countdown-heading">COUNTDOWN TO THE CELEBRATION</p>
            {!time.past ? (
              <div className="countdown-grid">
                <CountdownBox value={time.days} label="DAYS" />
                <span className="countdown-colon">:</span>
                <CountdownBox value={time.hours} label="HOURS" />
                <span className="countdown-colon">:</span>
                <CountdownBox value={time.minutes} label="MINUTES" />
                <span className="countdown-colon">:</span>
                <CountdownBox value={time.seconds} label="SECONDS" isSec />
              </div>
            ) : (
              <div className="celebration-arrived">
                <span className="arrived-icon">🎉</span>
                <p>The Blessed Day Has Arrived! Alhamdulillah!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function CountdownBox({ value, label, isSec }) {
  return (
    <div className={`countdown-box ${isSec ? 'is-seconds' : ''}`}>
      <span className="countdown-num">{String(value).padStart(2, '0')}</span>
      <span className="countdown-lbl">{label}</span>
    </div>
  )
}
