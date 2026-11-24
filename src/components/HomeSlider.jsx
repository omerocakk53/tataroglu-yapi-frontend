import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { RichText } from './RichText'
import { mediaUrl } from '../lib/api'

function SmartLink({ href, children, className }) {
  if (!href) return <span className={className}>{children}</span>
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return <a href={href} className={className}>{children}</a>
  }
  return <Link to={href} className={className}>{children}</Link>
}

export default function HomeSlider({ items = [], interval = 6500, videoSrc = '/assets/home-background.mp4' }) {
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const resumeRef = useRef(null)
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(false)

  const slides = useMemo(
    () => (Array.isArray(items) ? items : [])
      .filter((item) => item && item.active !== false && (item.title || item.src))
      .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)),
    [items],
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener?.('change', sync)
    return () => media.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    if (active >= slides.length) setActive(0)
  }, [slides.length, active])

  useEffect(() => {
    if (reduced || slides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, Math.max(2500, Number(interval) || 6500))
    return () => window.clearInterval(timer)
  }, [reduced, slides.length, interval])

  useEffect(() => {
    const hero = heroRef.current
    const video = videoRef.current
    if (!hero || reduced) return undefined

    let frame = 0
    const syncScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const rect = hero.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)))
        if (video && Number.isFinite(video.duration) && video.duration > 0) {
          try {
            video.currentTime = progress * video.duration
          } catch {
            // video henüz aranabilir durumda değil; sonraki kaydırmada tekrar denenecek.
          }
        }
        if (progress > 0 && progress < 1) {
          video?.play().catch(() => {})
        } else {
          video?.pause()
        }
      })
    }

    const onScroll = () => {
      syncScroll()
      if (resumeRef.current) window.clearTimeout(resumeRef.current)
      resumeRef.current = window.setTimeout(() => {
        const rect = hero.getBoundingClientRect()
        if (rect.bottom > 0 && rect.top < window.innerHeight) video?.play().catch(() => {})
        else video?.pause()
      }, 180)
    }

    const onReady = () => {
      const rect = hero.getBoundingClientRect()
      if (rect.bottom > 0 && rect.top < window.innerHeight) video?.play().catch(() => {})
      syncScroll()
    }

    video?.addEventListener('loadedmetadata', onReady)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', syncScroll)
    onReady()

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      if (resumeRef.current) window.clearTimeout(resumeRef.current)
      video?.removeEventListener('loadedmetadata', onReady)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', syncScroll)
    }
  }, [reduced])

  if (!slides.length) return null
  const slide = slides[active] || slides[0]

  const go = (direction) => {
    setActive((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section
      ref={heroRef}
      className="blueprint relative isolate min-h-[78vh] overflow-hidden bg-plum-900 text-white"
      aria-label="Ana sayfa tanıtım alanı"
    >
      {videoSrc && (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-30 h-full w-full object-cover"
          src={videoSrc}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-plum-900 via-plum-900/90 to-brand-900/60" />
      {slide.src && (
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-45 mix-blend-luminosity"
          style={{ backgroundImage: `url("${mediaUrl(slide.src)}")` }}
          role="img"
          aria-label={slide.alt || ''}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-900/90 via-transparent to-plum-900/30" />

      <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-5 py-24 lg:px-10">
        <div className="relative z-10 max-w-4xl">
          {slide.kicker && <p className="section-kicker on-dark mb-6">{slide.kicker}</p>}
          {slide.title && (
            <h1 className="section-title text-5xl sm:text-6xl lg:text-7xl">
              <RichText text={slide.title} />
            </h1>
          )}
          {slide.text && (
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
              {slide.text}
            </p>
          )}
          {slide.ctaLabel && (
            <div className="mt-8">
              <SmartLink
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-300 hover:text-plum-900"
              >
                {slide.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </SmartLink>
            </div>
          )}
        </div>

        {slides.length > 1 && (
          <div className="relative z-10 mt-16 flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Önceki slayt"
              className="rounded-sm border border-white/30 p-2 text-white/80 transition hover:border-brand-300 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Slaytlar">
              {slides.map((item, index) => (
                <button
                  key={item._id || index}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  aria-label={`${index + 1}. slayt`}
                  onClick={() => setActive(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    index === active ? 'w-10 bg-brand-300' : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Sonraki slayt"
              className="rounded-sm border border-white/30 p-2 text-white/80 transition hover:border-brand-300 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
