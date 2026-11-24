import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useSite } from '../context/SiteContext'
import { mediaUrl } from '../lib/api'
import SiteBackgroundVideo from './SiteBackgroundVideo'
import ScrollAmbient from './ScrollAmbient'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setWidth(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div className="scroll-progress" style={{ width: `${width}%` }} />
}

export default function Layout() {
  const site = useSite()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = site.navigation || []

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen overflow-x-hidden bg-surface">
      <SiteBackgroundVideo />
      <ScrollAmbient />
      <div className="noise" />
      <ScrollProgress />
      <ScrollToTop />

      <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <img className="h-11 w-11 rounded-full object-cover" src={mediaUrl(site.logo || '/assets/logo.jpg')} alt="" />
            <span className="font-display text-sm font-extrabold tracking-tight text-plum-900 sm:text-base">
              {site.brand || 'TATAROĞLU YAPI'}
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-5 xl:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-xs font-medium text-plum-700 hover:text-brand-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/iletisim"
            className="ml-auto hidden items-center gap-1 rounded-sm border border-brand-700 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-700 hover:text-white xl:ml-0 xl:inline-flex"
          >
            Teklif Al <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            className="ml-auto rounded-sm border border-line p-2 xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="overflow-hidden border-t border-line bg-white px-5 py-3 xl:hidden"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="block border-b border-line/60 py-3 font-display font-semibold text-plum-900"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/iletisim" className="my-4 block rounded-sm bg-brand-700 px-5 py-3 text-center font-semibold text-white">
              Teklif Al
            </Link>
          </motion.div>
        )}
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-h-[70vh]"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <footer className="relative z-10 bg-plum-900 py-14 text-brand-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-4 lg:px-10">
          <div>
            <div className="flex items-center gap-3">
              <img className="h-10 w-10 rounded-full object-cover" src={mediaUrl(site.logo || '/assets/logo.jpg')} alt="" />
              <span className="font-display font-extrabold text-white">{site.brand}</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.footer?.description}</p>
            <div className="mt-6 space-y-2 text-sm">
              {site.contact?.email && (
                <a className="flex items-center gap-2 hover:text-white" href={`mailto:${site.contact.email}`}>
                  <Mail className="h-4 w-4" /> {site.contact.email}
                </a>
              )}
              {site.contact?.phone && (
                <a className="flex items-center gap-2 hover:text-white" href={`tel:${site.contact.phone}`}>
                  <Phone className="h-4 w-4" /> {site.contact.phone}
                </a>
              )}
              {site.contact?.address && (
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {site.contact.address}
                </span>
              )}
            </div>
          </div>

          {site.footer?.columns?.map((column) => (
            <div key={column.title}>
              <h4 className="font-display text-sm font-bold text-white">{column.title}</h4>
              <div className="mt-5 flex flex-col gap-3 text-sm">
                {column.links?.map((link) => (
                  <Link key={link.href} to={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs lg:px-10">
          {site.footer?.copyright || `© ${new Date().getFullYear()} ${site.brand}. Tüm hakları saklıdır.`}
        </div>
      </footer>
    </div>
  )
}
