import { lazy, Suspense, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { mediaUrl } from '../lib/api'
import { PageLoading } from '../components/LoadingScreen'
import { RichText } from '../components/RichText'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'

// Leaflet yalnızca proje detayında gerekiyor; ana paketi şişirmesin.
const ProjectMap = lazy(() => import('../components/ProjectMap'))

const config = {
  project: { endpoint: '/projects', back: '/projelerimiz', backLabel: 'Tüm projeler', label: 'PROJE' },
  service: { endpoint: '/services', back: '/hizmetlerimiz', backLabel: 'Tüm hizmetler', label: 'HİZMET' },
  article: { endpoint: '/news', back: '/haberler', backLabel: 'Tüm haberler', label: 'HABER' },
}

function ProjectGallery({ images = [], title = '' }) {
  const trackRef = useRef(null)
  const items = (Array.isArray(images) ? images : [])
    .filter((image) => image?.src)
    .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))

  if (!items.length) return null

  const scroll = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({
      left: direction * Math.max(240, track.clientWidth * 0.8),
      behavior: 'smooth',
    })
  }

  return (
    <section className="mb-12 -mx-5 lg:-mx-10" aria-label="Görsel galerisi">
      <div className="mb-4 flex items-center justify-between gap-4 px-5 lg:px-10">
        <div>
          <p className="section-kicker">GÖRSEL GALERİSİ</p>
          <p className="mt-1 text-xs text-plum-700">{items.length} görsel · yatay kaydırın</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Önceki görsel"
            className="rounded-sm border border-line bg-white p-2 text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Sonraki görsel"
            className="rounded-sm border border-line bg-white p-2 text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:px-10"
      >
        {items.map((image, index) => (
          <figure
            key={`${image.src}-${index}`}
            className="w-[78vw] max-w-3xl shrink-0 snap-start sm:w-[52vw] lg:w-[34rem]"
          >
            <img
              src={mediaUrl(image.src)}
              alt={image.alt || `${title} görsel ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="h-72 w-full rounded-sm bg-surface object-cover sm:h-96"
            />
            {image.alt && <figcaption className="mt-2 text-xs text-plum-700">{image.alt}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  )
}

export default function DetailPage({ type }) {
  const { slug } = useParams()
  const settings = config[type]
  const { data: item, loading, error } = useApi(`${settings.endpoint}/${slug}`)

  if (loading) return <PageLoading />
  if (error || !item) return <NotFound />

  const meta = item.meta || {}
  const chips = Object.entries(meta)
    .filter(([key, value]) => value && !['icon', 'lat', 'lng'].includes(key))
    .slice(0, 6)

  return (
    <>
      <section className="blueprint relative overflow-hidden bg-plum-900 text-white">
        <div className="blueprint-ring left-[-6rem] top-[-10rem] h-[28rem] w-[28rem]" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
          <Reveal direction="up">
          <Link to={settings.back} className="inline-flex items-center gap-2 text-sm text-brand-100 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {settings.backLabel}
          </Link>
          <p className="section-kicker on-dark mt-10">{settings.label} / {meta.category || 'Tataroğlu Yapı'}</p>
          <h1 className="section-title mt-6 max-w-4xl text-5xl sm:text-6xl">
            <RichText text={item.title} />
          </h1>
          {item.summary && <p className="mt-7 max-w-2xl text-lg text-brand-100">{item.summary}</p>}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 lg:px-10 lg:py-28">
        <Reveal direction="left">
        {item.cover?.src && (
          <img
            src={mediaUrl(item.cover.src)}
            alt={item.cover.alt || item.title}
            loading="lazy"
            decoding="async"
            className="mb-12 w-full rounded-sm object-cover"
          />
        )}
        <ProjectGallery images={item.gallery} title={item.title} />
        {type === 'project' && (
          <Suspense fallback={<div className="mb-12 h-80 w-full animate-pulse rounded-sm border border-line bg-surface" />}>
            <ProjectMap title={item.title} location={meta.location} lat={meta.lat} lng={meta.lng} />
          </Suspense>
        )}
        </Reveal>
        <Reveal direction="right">
        {chips.length > 0 && (
          <div className="mb-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {chips.map(([key, value]) => (
              <div key={key} className="bg-white p-5">
                <p className="font-display text-xs tracking-[0.15em] text-brand-700 uppercase">{key}</p>
                <p className="mt-2 font-semibold text-plum-900">{value}</p>
              </div>
            ))}
          </div>
        )}
        <div className="space-y-6 text-base leading-relaxed text-plum-700">
          {String(item.body || '')
            .split('\n\n')
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </div>
        <Link
          to="/iletisim"
          className="mt-12 inline-flex items-center gap-2 rounded-sm bg-brand-700 px-6 py-3.5 font-semibold text-white hover:bg-brand-800"
        >
          Bu konuda görüşmek için iletişime geçin <ArrowUpRight className="h-4 w-4" />
        </Link>
        </Reveal>
      </section>
    </>
  )
}
