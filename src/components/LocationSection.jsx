const MAPS_LINK = 'https://maps.app.goo.gl/U11VfrEeKzwqwzC7A'
const PHONE_NUMBER = '7830599988'

export default function LocationSection() {
  return (
    <section className="location-section" id="location-section">
      <div className="section-dark-ambient" />

      <div className="location-content-wrapper">
        <div className="location-header">
          <span className="gold-sub-tag">CELEBRATION VENUE</span>
          <h2 className="location-title">Venue &amp; Location</h2>
          <div className="card-divider-ornament">
            <span className="divider-line" />
            <span className="divider-diamond">◆</span>
            <span className="divider-line" />
          </div>
          <p className="location-subtext">
            We eagerly look forward to welcoming you and your family to celebrate this blessed occasion with us.
          </p>
        </div>

        {/* Primary Venue Detail Card */}
        <div className="venue-highlight-card">
          <div className="venue-icon-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1M14 10h1M9 14h1M14 14h1M9 18h1M14 18h1" />
            </svg>
          </div>
          <span className="venue-label">WALIMA DESTINATION</span>
          <h3 className="venue-name">Goel Farms</h3>
          <p className="venue-address">
            Gagan Tiraha, Sambhal Rd, near Pataakha Factory,
            <br />
            near Moradabad Bypass Road, Moradabad,
            <br />
            <span className="venue-state">Uttar Pradesh 244001</span>
          </p>

          {/* Contact & RSVP Bar */}
          <div className="venue-contact-bar">
            <div className="contact-info-block">
              <span className="contact-label">FOR INQUIRIES &amp; RSVP</span>
              <span className="contact-number">+91 {PHONE_NUMBER}</span>
            </div>
            <div className="contact-action-buttons">
              <a href={`tel:${PHONE_NUMBER}`} className="contact-btn call-btn" title="Call directly">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call Us</span>
              </a>
              <a
                href={`https://wa.me/91${PHONE_NUMBER}?text=Assalam%20o%20Alaikum%2C%20heartiest%20congratulations%20on%20the%20Walima%20celebration%20of%20Anas%20%26%20Alisha!`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn wa-btn"
                title="Chat on WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Google Map Card */}
        <div className="map-container-card">
          <div className="map-frame-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.4!2d78.74!3d28.81!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQ4JzM2LjAiTiA3OMKwNDQnMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Goel Farms Moradabad Location Map"
              className="map-iframe"
            />
            <div className="map-dark-filter-overlay" />
          </div>

          <div className="location-actions">
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-button"
            >
              <span className="btn-glow" />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span>Get Directions to Goel Farms</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="arrow-icon">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
