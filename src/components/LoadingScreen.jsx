import { useEffect, useState } from 'react'

export default function LoadingScreen({ isLoading }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => setHidden(true), 800)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  if (hidden) return null

  return (
    <div className={`loading-screen dark-loader ${!isLoading ? 'hidden' : ''}`}>
      <div className="loading-star-container">
        <svg viewBox="0 0 100 100" className="loading-islamic-star">
          {/* Outer rotating 8-point geometric star */}
          <polygon points="50,5 64,36 95,50 64,64 50,95 36,64 5,50 36,36" fill="none" stroke="url(#loadGold)" strokeWidth="1.5" />
          <polygon points="50,15 60,40 85,50 60,60 50,85 40,60 15,50 40,40" fill="none" stroke="url(#loadGold)" strokeWidth="0.8" opacity="0.6" />
          <circle cx="50" cy="50" r="12" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="50" cy="50" r="4" fill="#FFF2A8" />
          <defs>
            <linearGradient id="loadGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2A8" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A7B38" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <p className="loading-bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
      <p className="loading-text">UNVEILING ROYAL WALIMA</p>
      <div className="loading-progress-bar">
        <div className="loading-progress-fill" />
      </div>
    </div>
  )
}
