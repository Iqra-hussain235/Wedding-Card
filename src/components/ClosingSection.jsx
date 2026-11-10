export default function ClosingSection() {
  return (
    <section className="closing-section" id="closing-section">
      <div className="section-dark-ambient" />

      <div className="closing-content-wrapper">
        <div className="closing-royal-card">
          <div className="card-top-crescent">
            <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 5 A25 25 0 1 0 30 55 A20 20 0 1 1 30 5" fill="url(#goldGradClosing)" />
              <circle cx="35" cy="18" r="2.5" fill="#FFFDF8" />
              <defs>
                <linearGradient id="goldGradClosing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF2A8" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#9A7B38" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="card-divider-ornament">
            <span className="divider-line" />
            <span className="divider-motif">✦ ﷽ ✦</span>
            <span className="divider-line" />
          </div>

          <blockquote className="closing-message-quote">
            "Your presence and duas will make our celebration even more special.
            We look forward to celebrating this blessed occasion with you."
          </blockquote>

          <div className="closing-signatures">
            <span className="closing-duas-tag">WITH LOVE &amp; DUAS</span>
            <h3 className="closing-couple-names">
              <span className="gold-shimmer-text">Anas</span>
              <span className="closing-ampersand">&amp;</span>
              <span className="gold-shimmer-text">Alisha</span>
            </h3>
            <p className="closing-date-stamp">Thursday, 3 December 2026</p>
          </div>

          <div className="card-divider-ornament">
            <span className="divider-line" />
            <span className="divider-diamond">◆</span>
            <span className="divider-line" />
          </div>

          <p className="barakallah-verse">
            بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            <br />
            <span className="barakallah-trans">
              "May Allah bless you and shower His blessings upon you, and unite you in goodness."
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
