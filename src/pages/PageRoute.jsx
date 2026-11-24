import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { PageLoading } from '../components/LoadingScreen'
import { RichText } from '../components/RichText'
import { Ctas, SectionRenderer } from '../components/sections'
import HomeSlider from '../components/HomeSlider'
import Reveal from '../components/Reveal'
import { useSite } from '../context/SiteContext'
import NotFound from './NotFound'

export default function PageRoute({ slug: fixedSlug }) {
  const params = useParams()
  const slug = fixedSlug || params.slug
  const site = useSite()
  const { data: page, loading, error } = useApi(`/pages/${slug}`)

  if (loading) return <PageLoading />
  if (error || !page) return <NotFound />

  const hero = page.hero || {}
  const slider = site?.slider || {}
  const showSlider = slug === 'home' && slider.enabled && Array.isArray(slider.items) && slider.items.length > 0

  return (
    <>
      {showSlider ? (
        <HomeSlider items={slider.items} interval={slider.interval} />
      ) : (
        <section className="blueprint relative overflow-hidden bg-plum-900 text-white">
          <div className="blueprint-ring left-[-8rem] top-[-8rem] h-[28rem] w-[28rem]" />
          <div className="blueprint-ring bottom-[-12rem] right-[-6rem] h-[34rem] w-[34rem]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
            <div className="relative z-10 lg:col-span-8">
              <Reveal direction="up">
                {hero.kicker && <p className="section-kicker on-dark mb-6">{hero.kicker}</p>}
                <h1 className="section-title text-5xl sm:text-6xl lg:text-7xl">
                  <RichText text={hero.title || page.title} />
                </h1>
                {hero.lead && (
                  <p className="mt-8 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
                    {hero.lead}
                  </p>
                )}
                <Ctas ctas={hero.ctas} dark />
              </Reveal>
            </div>
            <div className="relative hidden lg:col-span-4 lg:block">
              <div className="blueprint-ring left-6 top-6 h-64 w-64" />
              <div className="blueprint-ring left-16 top-16 h-44 w-44" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[11rem] font-extrabold leading-none tracking-tighter text-white/5">
                TY
              </div>
            </div>
          </div>
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-8 text-xs tracking-[0.3em] text-brand-100/70 lg:px-10">
            <span>01 / {String(page.sections?.length || 1).padStart(2, '0')}</span>
            <span>SCROLL <span className="ml-2 inline-block h-px w-12 bg-brand-300 align-middle" /></span>
          </div>
        </section>
      )}

      {page.sections?.map((section, index) => (
        <Reveal key={section._id || index} direction={index % 2 === 0 ? 'left' : 'right'}>
          <SectionRenderer section={section} />
        </Reveal>
      ))}
    </>
  )
}

export function BackLink({ to = '/', label = 'Geri dön' }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
      <ArrowLeft className="h-4 w-4" /> {label}
    </Link>
  )
}
