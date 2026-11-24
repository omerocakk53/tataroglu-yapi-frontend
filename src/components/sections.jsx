import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardList,
  House,
  KeyRound,
  RefreshCcw,
  Ruler,
} from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { mediaUrl } from '../lib/api'
import { RichText } from './RichText'

const icons = { House, Building2, RefreshCcw, KeyRound, ClipboardList, Ruler }

const collectionEndpoints = {
  projects: '/projects',
  services: '/services',
  articles: '/news',
  references: '/references',
}

function SmartLink({ href, children, className }) {
  if (!href) return <span className={className}>{children}</span>
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  )
}

export function Ctas({ ctas = [], dark = false }) {
  if (!ctas.length) return null
  return (
    <div className="mt-8 flex flex-wrap items-center gap-5">
      {ctas.map((cta, index) => {
        const base =
          'inline-flex items-center gap-2 text-sm font-semibold transition'
        const styles = {
          primary: dark
            ? 'rounded-sm bg-brand-700 px-6 py-3.5 text-white hover:bg-brand-300 hover:text-plum-900'
            : 'rounded-sm bg-brand-700 px-6 py-3.5 text-white hover:bg-brand-800',
          ghost:
            'rounded-sm border border-brand-700 px-5 py-3 text-brand-700 hover:bg-brand-700 hover:text-white',
          light: 'rounded-sm bg-white px-7 py-4 text-brand-800 hover:bg-brand-300',
          link: dark
            ? 'text-brand-100 underline decoration-brand-300 underline-offset-8 hover:text-white'
            : 'text-brand-700 underline decoration-brand-300 underline-offset-8 hover:text-brand-800',
        }
        return (
          <SmartLink
            key={index}
            href={cta.href}
            className={`${base} ${styles[cta.style] || styles.primary}`}
          >
            {cta.label}
            {cta.style !== 'link' && <ArrowUpRight className="h-4 w-4" />}
          </SmartLink>
        )
      })}
    </div>
  )
}

function Heading({ section, dark = false }) {
  if (!section.title && !section.kicker && !section.lead) return null
  return (
    <div className="mb-12 max-w-3xl">
      {section.kicker && (
        <p className={`section-kicker ${dark ? 'on-dark' : ''}`}>{section.kicker}</p>
      )}
      {section.title && (
        <h2 className={`section-title mt-5 text-4xl sm:text-5xl ${dark ? 'text-white' : 'text-plum-900'}`}>
          <RichText text={section.title} />
        </h2>
      )}
      {section.lead && (
        <p className={`mt-5 max-w-2xl ${dark ? 'text-brand-100' : 'text-plum-700'}`}>
          {section.lead}
        </p>
      )}
    </div>
  )
}

function ArtCard({ item }) {
  return (
    <SmartLink
      href={item.href}
      className="group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-sm border border-line bg-white p-7"
    >
      <div className={`absolute inset-0 ${item.art || 'art-1'} transition duration-700 group-hover:scale-105`} />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/30 to-transparent" />
      <div className="relative flex h-full flex-col justify-between">
        {item.no && (
          <span className="font-display text-xs tracking-[0.25em] text-brand-100">{item.no}</span>
        )}
        <div>
          <h3 className="font-display text-3xl font-extrabold text-white">{item.title}</h3>
          {item.text && <p className="mt-2 text-sm text-brand-100">{item.text}</p>}
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
            Detaylı Bilgi
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </div>
    </SmartLink>
  )
}

function IntroSection({ section }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
      <Heading section={section} />
      {section.items?.length > 0 && (
        <div className="grid gap-6 md:grid-cols-3">
          {section.items.map((item, index) => (
            <ArtCard key={item.slug || item.title || index} item={item} />
          ))}
        </div>
      )}
      <Ctas ctas={section.ctas} />
    </section>
  )
}

function GridSection({ section }) {
  return (
    <section className="border-y border-line bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Heading section={section} />
        <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {section.items?.map((item, index) => {
            const Icon = icons[item.icon] || Ruler
            return (
              <SmartLink
                key={item.slug || item.title || index}
                href={item.href}
                className="group bg-white p-8 transition hover:bg-brand-50"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-brand-700" strokeWidth={1.5} />
                  <span className="font-display text-xs tracking-[0.2em] text-line">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-xl font-bold text-plum-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-700">{item.text}</p>
                <ArrowUpRight className="mt-6 h-4 w-4 text-brand-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </SmartLink>
            )
          })}
        </div>
        <Ctas ctas={section.ctas} />
      </div>
    </section>
  )
}

function StepsSection({ section }) {
  const dark = section.variant === 'dark'
  const inner = (
    <>
      <Heading section={section} dark={dark} />
      <div className="grid gap-px bg-brand-300/20 sm:grid-cols-2 lg:grid-cols-5">
        {section.items?.map((step, index) => (
          <div key={step.no || index} className={`p-6 ${dark ? 'bg-plum-900' : 'bg-white'}`}>
            <span className={`font-display text-xs tracking-[0.25em] ${dark ? 'text-brand-300' : 'text-brand-700'}`}>
              {step.no || String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={`mt-4 font-display text-lg font-bold ${dark ? 'text-white' : 'text-plum-900'}`}>
              {step.title}
            </h3>
            <p className={`mt-2 text-xs leading-relaxed ${dark ? 'text-brand-100' : 'text-plum-700'}`}>
              {step.text}
            </p>
          </div>
        ))}
      </div>
      <Ctas ctas={section.ctas} dark={dark} />
    </>
  )

  if (!dark) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
        {inner}
      </section>
    )
  }
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
      <div className="rounded-sm bg-plum-900 p-8 text-white lg:p-14">{inner}</div>
    </section>
  )
}

function SplitSection({ section }) {
  return (
    <section className="border-t border-line bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Heading section={section} />
        <div className="grid gap-6 lg:grid-cols-2">
          {section.items?.map((item, index) => (
            <div key={item.title || index} className="rounded-sm border border-line bg-white p-9">
              {item.label && (
                <span className="font-display text-xs tracking-[0.25em] text-brand-700">
                  {item.label}
                </span>
              )}
              <h3 className="mt-6 font-display text-3xl font-extrabold text-plum-900">{item.title}</h3>
              <p className="mt-4 text-plum-700">{item.text}</p>
              {item.cta && (
                <SmartLink
                  href={item.cta.href}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700"
                >
                  {item.cta.label} <ArrowRight className="h-4 w-4" />
                </SmartLink>
              )}
            </div>
          ))}
        </div>
        <Ctas ctas={section.ctas} />
      </div>
    </section>
  )
}

function TextSection({ section }) {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 lg:px-10 lg:py-28">
      <Heading section={section} />
      <div className="space-y-6 text-base leading-relaxed text-plum-700">
        {(section.paragraphs?.length ? section.paragraphs : [section.body]).filter(Boolean).map(
          (paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ),
        )}
      </div>
      <Ctas ctas={section.ctas} />
    </section>
  )
}

function StatsSection({ section }) {
  return (
    <section className="border-y border-line bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Heading section={section} />
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {section.items?.map((item, index) => (
            <div key={item.label || index} className="bg-white p-8">
              <p className="font-display text-3xl font-extrabold text-brand-700">{item.value}</p>
              <p className="mt-3 font-display text-sm font-bold text-plum-900">{item.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-plum-700">{item.text}</p>
            </div>
          ))}
        </div>
        <Ctas ctas={section.ctas} />
      </div>
    </section>
  )
}

function CtaSection({ section }) {
  return (
    <section className="bg-brand-800 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <p className="section-kicker on-dark">{section.kicker}</p>
        <h2 className="section-title mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          <RichText text={section.title} />
        </h2>
        {section.lead && <p className="mt-5 max-w-xl text-brand-100">{section.lead}</p>}
        <Ctas ctas={section.ctas} dark />
      </div>
    </section>
  )
}

function ProjectCard({ item }) {
  const meta = item.meta || {}
  const chips = [meta.category, meta.location, meta.year, meta.status].filter(Boolean)
  return (
    <Link to={`/projelerimiz/${item.slug}`} className="group overflow-hidden rounded-sm border border-line bg-white transition hover:border-brand-300">
      <div className={`relative h-52 ${item.cover ? '' : 'art-1'}`}>
        {item.cover?.src ? (
          <img src={mediaUrl(item.cover.src)} alt={item.cover.alt || item.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_18px,rgba(255,255,255,.08)_18px,rgba(255,255,255,.08)_19px)]" />
        )}
        <span className="absolute left-5 top-5 rounded-sm bg-plum-900/80 px-3 py-1 text-xs text-brand-100">
          {meta.category || 'Proje'}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-plum-900">{item.title}</h3>
        {item.summary && <p className="mt-3 text-sm leading-relaxed text-plum-700">{item.summary}</p>}
        {chips.length > 1 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.slice(1).map((chip, index) => (
              <span key={index} className="rounded-sm bg-brand-50 px-2.5 py-1 text-xs text-brand-700">
                {chip}
              </span>
            ))}
          </div>
        )}
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
          Projeyi İncele <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

function ServiceCard({ item }) {
  const Icon = icons[item.meta?.icon] || Ruler
  return (
    <Link to={`/hizmetlerimiz/${item.slug}`} className="group rounded-sm border border-line bg-white p-8 transition hover:bg-brand-50">
      <div className="flex items-center justify-between">
        <Icon className="h-7 w-7 text-brand-700" strokeWidth={1.5} />
        <ArrowUpRight className="h-4 w-4 text-brand-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
      <h3 className="mt-8 font-display text-xl font-bold text-plum-900">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-plum-700">{item.summary}</p>
    </Link>
  )
}

function ArticleCard({ item }) {
  return (
    <Link to={`/haberler/${item.slug}`} className="group rounded-sm border border-line bg-white p-8 transition hover:border-brand-300">
      {item.meta?.category && (
        <span className="font-display text-xs tracking-[0.2em] text-brand-700">{item.meta.category}</span>
      )}
      <h3 className="mt-5 font-display text-xl font-bold text-plum-900">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-plum-700">{item.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
        Haberi Oku <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  )
}

function ReferenceCard({ item }) {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-sm border border-line bg-white p-8 text-center">
      <span className="font-display font-bold text-plum-700">{item.title}</span>
    </div>
  )
}

function CollectionSection({ section }) {
  const endpoint = collectionEndpoints[section.source]
  const { data, loading, error } = useApi(
    endpoint ? `${endpoint}?limit=${section.limit || 12}` : null,
    Boolean(endpoint),
  )

  const renderers = {
    projects: ProjectCard,
    services: ServiceCard,
    articles: ArticleCard,
    references: ReferenceCard,
  }
  const Card = renderers[section.source] || ProjectCard

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
      <Heading section={section} />
      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="skeleton h-64" />
          ))}
        </div>
      )}
      {error && <p className="text-sm text-red-600">İçerik yüklenemedi: {error.message}</p>}
      {!loading && !error && data?.length === 0 && (
        <div className="rounded-sm border border-dashed border-line bg-white p-10 text-center text-plum-700">
          Bu alana henüz içerik eklenmedi. İçerik API üzerinden eklendiğinde burada görünecek.
        </div>
      )}
      {!loading && !error && data?.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <Card key={item._id} item={item} />
          ))}
        </div>
      )}
      <Ctas ctas={section.ctas} />
    </section>
  )
}

export function SectionRenderer({ section }) {
  switch (section.type) {
    case 'intro':
      return <IntroSection section={section} />
    case 'grid':
      return <GridSection section={section} />
    case 'steps':
      return <StepsSection section={section} />
    case 'split':
      return <SplitSection section={section} />
    case 'text':
      return <TextSection section={section} />
    case 'stats':
      return <StatsSection section={section} />
    case 'cta':
      return <CtaSection section={section} />
    case 'collection':
      return <CollectionSection section={section} />
    default:
      return null
  }
}
