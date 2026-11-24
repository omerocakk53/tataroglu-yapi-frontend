import { useEffect, useRef, useState } from 'react'

// Site genelinde, içeriklerin arkasında çok soluk bir video katmanı.
// Kaydırma konumu videonun zaman çizelgesine bağlanır; böylece bölüm
// aralarında hareket eden ince bir detay dokusu oluşur.
export default function SiteBackgroundVideo({ src = '/assets/home-background.mp4' }) {
  const videoRef = useRef(null)
  const frameRef = useRef(0)
  const lastSeekRef = useRef(-1)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener?.('change', sync)
    return () => media.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduced) return undefined

    const play = () => video.play().catch(() => {})
    const syncScroll = () => {
      if (frameRef.current) return
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        if (!Number.isFinite(video.duration) || video.duration <= 0) return
        const target = progress * video.duration
        // Gereksiz seek'ler videoyu takip ettirmez; küçük sapmaları yok say.
        if (lastSeekRef.current < 0 || Math.abs(target - lastSeekRef.current) > 0.15) {
          try {
            video.currentTime = target
            lastSeekRef.current = target
          } catch {
            // Metadata henüz hazır değilse sonraki kaydırmada tekrar denenecek.
          }
        }
      })
    }

    video.addEventListener('loadedmetadata', play)
    window.addEventListener('scroll', syncScroll, { passive: true })
    window.addEventListener('resize', syncScroll)
    play()
    syncScroll()

    return () => {
      video.removeEventListener('loadedmetadata', play)
      window.removeEventListener('scroll', syncScroll)
      window.removeEventListener('resize', syncScroll)
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      video.pause()
    }
  }, [reduced, src])

  if (!src) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <video
        ref={videoRef}
        className="h-full w-full object-cover opacity-[0.14] saturate-50"
        src={src}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/70 via-surface/25 to-surface/80" />
    </div>
  )
}
