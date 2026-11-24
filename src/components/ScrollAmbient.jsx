import { useEffect, useRef } from 'react'

// İçeriklerin arasında çok soluk ışık lekeleri oluşturan dekoratif katman.
// Kaydırma ilerledikçe üstteki leke aşağı süzülür; okunabilirliği bozmaz.
export default function ScrollAmbient() {
  const glowRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        if (!glowRef.current) return
        glowRef.current.style.transform = `translate3d(0, ${Math.round(progress * 52)}vh, 0)`
        glowRef.current.style.opacity = String(0.5 + Math.sin(progress * Math.PI) * 0.3)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        ref={glowRef}
        className="absolute -left-48 top-[-12vh] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(96,168,219,0.18),transparent_66%)] blur-2xl"
      />
      <div className="absolute -right-48 bottom-[-12vh] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(86,24,60,0.14),transparent_66%)] blur-2xl" />
    </div>
  )
}
