import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { mediaUrl } from '../lib/api'
import { PageLoading } from '../components/LoadingScreen'
import { RichText } from '../components/RichText'
import NotFound from './NotFound'

const config = {
  project: { endpoint: '/projects', back: '/projelerimiz', backLabel: 'Tüm projeler', label: 'PROJE' },
  service: { endpoint: '/services', back: '/hizmetlerimiz', backLabel: 'Tüm hizmetler', label: 'HİZMET' },
  article: { endpoint: '/news', back: '/haberler', backLabel: 'Tüm haberler', label: 'HABER' },
}

export default function DetailPage({ type }) {
  const { slug } = useParams()
  const settings = config[type]
  const { data: item, loading, error } = useApi(`${settings.endpoint}/${slug}`)

  if (loading) return <PageLoading />
  if (error || !item) return <NotFound />

  const meta = item.meta || {}
  const chips = Object.entries(meta)
    .filter(([key, value]) => value && !['icon'].includes(key))
    .slice(0, 6)

  return (
    <>
      <section className="blueprint relative overflow-hidden bg-plum-900 text-white">
        <div className="blueprint-ring left-[-6rem] top-[-10rem] h-[28rem] w-[28rem]" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
          <Link to={settings.back} className="inline-flex items-center gap-2 text-sm text-brand-100 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {settings.backLabel}
          </Link>
          <p className="section-kicker on-dark mt-10">{settings.label} / {meta.category || 'Tataroğlu Yapı'}</p>
          <h1 className="section-title mt-6 max-w-4xl text-5xl sm:text-6xl">
            <RichText text={item.title} />
          </h1>
          {item.summary && <p className="mt-7 max-w-2xl text-lg text-brand-100">{item.summary}</p>}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 lg:px-10 lg:py-28">
        {item.cover?.src && (
          <img
            src={mediaUrl(item.cover.src)}
            alt={item.cover.alt || item.title}
            className="mb-12 w-full rounded-sm object-cover"
          />
        )}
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
      </section>
    </>
  )
}
