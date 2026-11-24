import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { RichText } from './RichText'
import { useSite } from '../context/SiteContext'
import { mediaUrl } from '../lib/api'

function SmartLink({ href, children, className }) {
  if (!href) return <span className={className}>{children}</span>
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return <a href={href} className={className}>{children}</a>
  }
  return <Link to={href} className={className}>{children}</Link>
}

export default function HomeSlider({ items = [], interval = 6500 }) {
  const site = useSite()
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(false)
  const stepMs = Math.max(2500, Number(interval) || 6500)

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

  // Otomatik geçiş her zaman aktif; manuelle gezinmede sayaç sıfırlanır.
  useEffect(() => {
    if (slides.length < 2) return undefined
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length)
    }, stepMs)
    return () => window.clearTimeout(timer)
  }, [active, slides.length, stepMs])

  if (!slides.length) return null
  const slide = slides[active] || slides[0]
  const motionDuration = reduced ? 0 : 0.42

  const go = (direction) => {
    setActive((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section
      className="blueprint relative isolate min-h-[78vh] overflow-hidden bg-plum-900 text-white"
      aria-label="Ana sayfa tanıtım alanı"
    >
      <div className="absolute inset-0 -z-30 bg-gradient-to-r from-plum-900 via-plum-900/95 to-brand-900/70" />
      <AnimatePresence initial={false}>
        {slide.src && (
          <motion.div
            key={slide.src}
            className="absolute inset-0 -z-20 bg-cover bg-center blur-[3px]"
            style={{ backgroundImage: `url("${mediaUrl(slide.src)}")` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.6 }}
            role="img"
            aria-label={slide.alt || ''}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-900/95 via-plum-900/40 to-plum-900/20" />

      <div className="relative mx-auto grid min-h-[78vh] max-w-7xl gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="grid gap-10 lg:col-span-12 lg:grid-cols-12 lg:items-center"
            initial={{ opacity: 0, y: reduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -12 }}
            transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative z-10 lg:col-span-7">
              {slide.kicker && <p className="section-kicker on-dark mb-6">{slide.kicker}</p>}
              {slide.title && (
                <h1 className="section-title text-4xl sm:text-5xl lg:text-6xl">
                  <RichText text={slide.title} />
                </h1>
              )}
              {slide.text && (
                <p className="mt-7 max-w-2xl text-sm leading-relaxed text-brand-100 sm:text-base">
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

            {slide.src && (
              <div className="relative hidden lg:col-span-5 lg:block">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-white/15 bg-plum-900 shadow-[0_30px_80px_rgba(10,10,25,.45)]">
                  <img src={mediaUrl(slide.src)} alt={slide.alt || ''} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-plum-900/60 via-transparent to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between text-[10px] font-semibold tracking-[0.25em] text-white/90">
                    <span>{site.brand || 'TATAROĞLU YAPI'}</span>
                    <span className="text-brand-100/80">
                      {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {slides.length > 1 && (
          <div className="relative z-10 mt-4 flex items-center gap-4 lg:col-span-12">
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
            <div className="h-px w-12 overflow-hidden bg-white/20" aria-hidden="true">
              <motion.span
                key={`progress-${active}`}
                className="block h-full origin-left bg-brand-300"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: stepMs / 1000, ease: 'linear' }}
              />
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
