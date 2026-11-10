import { useRef, useState, useCallback, useEffect, forwardRef, useImperativeHandle } from 'react'

const YT_VIDEO_ID = '3rSHpD88s9k'
const AUDIO_SOURCES = [
  '/audio/noor_ul_nikah.m4a',
  '/audio/nasheed.m4a',
  '/audio/nasheed.mp3'
]

const MusicControl = forwardRef(function MusicControl({ autoStart = true }, ref) {
  const audioRef = useRef(null)
  const ytPlayerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const userStoppedRef = useRef(false) // Track if user explicitly clicked stop

  // Initialize HTML5 Audio and setup seamless autoplay
  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.volume = 0.45
    audio.preload = 'auto'
    audio.src = AUDIO_SOURCES[0]
    audioRef.current = audio

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    let srcIndex = 0
    const onError = () => {
      srcIndex++
      if (srcIndex < AUDIO_SOURCES.length) {
        audio.src = AUDIO_SOURCES[srcIndex]
        audio.load()
      }
    }
    audio.addEventListener('error', onError)

    // Attempt automatic playback immediately
    const tryAutoplay = () => {
      if (userStoppedRef.current) return
      audio.play().then(() => {
        setIsPlaying(true)
        removeInteractionListeners()
      }).catch(() => {
        // Autoplay blocked by browser policy until user gesture
      })
    }

    // Global interaction listener: starts playing on first touch, click or scroll
    const onFirstUserInteraction = () => {
      if (userStoppedRef.current) return
      tryAutoplay()
    }

    const removeInteractionListeners = () => {
      window.removeEventListener('pointerdown', onFirstUserInteraction)
      window.removeEventListener('touchstart', onFirstUserInteraction)
      window.removeEventListener('click', onFirstUserInteraction)
      window.removeEventListener('scroll', onFirstUserInteraction)
    }

    window.addEventListener('pointerdown', onFirstUserInteraction, { passive: true })
    window.addEventListener('touchstart', onFirstUserInteraction, { passive: true })
    window.addEventListener('click', onFirstUserInteraction, { passive: true })
    window.addEventListener('scroll', onFirstUserInteraction, { passive: true, once: true })

    // Try immediately on load
    tryAutoplay()

    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      removeInteractionListeners()
    }
  }, [])

  // Initialize YouTube Player API as fallback
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag)
    }

    window.onYouTubeIframeAPIReady = () => {
      try {
        ytPlayerRef.current = new window.YT.Player('hidden-yt-player', {
          height: '1',
          width: '1',
          videoId: YT_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: YT_VIDEO_ID,
            playsinline: 1,
            modestbranding: 1
          },
          events: {
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true)
              } else if (event.data === window.YT.PlayerState.PAUSED || event.data === window.YT.PlayerState.ENDED) {
                setIsPlaying(false)
              }
            }
          }
        })
      } catch (err) {
        console.warn('YouTube API init error', err)
      }
    }
  }, [])

  const playMusic = useCallback(() => {
    userStoppedRef.current = false
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {
        if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
          try {
            ytPlayerRef.current.playVideo()
            setIsPlaying(true)
          } catch {
            setIsPlaying(false)
          }
        }
      })
    }
  }, [])

  const pauseMusic = useCallback(() => {
    userStoppedRef.current = true // User explicitly chose to stop
    if (audioRef.current) {
      audioRef.current.pause()
    }
    if (ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
      try {
        ytPlayerRef.current.pauseVideo()
      } catch {}
    }
    setIsPlaying(false)
  }, [])

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      pauseMusic()
    } else {
      playMusic()
    }
  }, [isPlaying, playMusic, pauseMusic])

  useImperativeHandle(ref, () => ({
    play: playMusic,
    pause: pauseMusic,
    toggle: toggleMusic,
    isPlaying
  }))

  return (
    <>
      {/* Hidden YouTube container for backup playback */}
      <div
        id="hidden-yt-player"
        style={{
          position: 'fixed',
          top: -9999,
          left: -9999,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <button
        className={`music-control ${isPlaying ? 'is-active' : 'is-paused'}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Click to stop music' : 'Click to play music'}
        title={isPlaying ? 'Click to Stop Music' : 'Click to Play Music'}
      >
        <div className={`music-glow-ring ${isPlaying ? 'pulsing' : ''}`} />
        <div className={`music-bars ${isPlaying ? 'playing' : ''}`}>
          <div className="music-bar" />
          <div className="music-bar" />
          <div className="music-bar" />
          <div className="music-bar" />
        </div>
        <div className="music-label-group">
          <span className="music-track-title">Noor-ul-Nikah</span>
          <span className="music-track-status">
            {isPlaying ? 'Playing • Click to Stop ⏹' : 'Paused • Click to Play ▶'}
          </span>
        </div>
      </button>
    </>
  )
})

export default MusicControl
