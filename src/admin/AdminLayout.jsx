import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award,
  Building2,
  FileText,
  Image,
  LayoutDashboard,
  Newspaper,
  Settings,
  Wrench,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { API_ENABLED, STATIC_MODE_MESSAGE } from '../lib/api'

const navigation = [
  { to: '/admin', label: 'Genel Bakış', icon: LayoutDashboard, end: true, hint: 'İçerik sayıları ve genel durum' },
  { to: '/admin/pages', label: 'Sayfalar', icon: FileText, hint: 'Hero, bölümler ve SEO düzenleme' },
  { to: '/admin/projects', label: 'Projeler', icon: Building2, hint: 'Proje kayıtlarını yönetme' },
  { to: '/admin/services', label: 'Hizmetler', icon: Wrench, hint: 'Hizmet alanlarını yönetme' },
  { to: '/admin/news', label: 'Haberler', icon: Newspaper, hint: 'Haber yazılarını yönetme' },
  { to: '/admin/references', label: 'Referanslar', icon: Award, hint: 'Referans ve çözüm ortakları' },
  { to: '/admin/media', label: 'Medya', icon: Image, hint: 'Görsel yükleme ve listeleme' },
  { to: '/admin/settings', label: 'Site Ayarları', icon: Settings, hint: 'Marka, menü, footer ve iletişim' },
]

export default function AdminLayout() {
  const location = useLocation()
  const [key, setKey] = useState(() => localStorage.getItem('adminKey') || 'local-dev-key')
  const [saved, setSaved] = useState(false)

  const saveKey = () => {
    localStorage.setItem('adminKey', key)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1600)
  }

  return (
    <div className="flex min-h-screen bg-surface">
      <aside className="hidden w-64 shrink-0 flex-col bg-plum-900 text-brand-100 lg:flex">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <img className="h-10 w-10 rounded-full object-cover" src="/assets/logo.jpg" alt="" />
          <div>
            <p className="font-display text-sm font-extrabold text-white">TATAROĞLU YAPI</p>
            <p className="text-[10px] tracking-[0.25em] text-brand-300">YÖNETİM PANELİ</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-6">
          {navigation.map(({ to, label, icon: Icon, end, hint }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={hint}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition ${
                  isActive ? 'bg-brand-700 text-white' : 'hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 px-6 py-5 text-xs">
          <Link to="/" className="text-brand-300 hover:text-white">
            ← Siteyi görüntüle
          </Link>
          <p className="mt-2 text-brand-100/50">{API_ENABLED ? 'v0.2 · API bağlı' : 'v0.2 · Statik veri'}</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-4 border-b border-line bg-white px-5 py-4 lg:px-10">
          <div className="lg:hidden">
            <Link to="/" className="font-display text-sm font-bold text-plum-900">
              ← Site
            </Link>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {!API_ENABLED && (
              <span className="rounded-sm bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900">
                Statik mod · salt okunur
              </span>
            )}
            <label className="text-xs font-semibold text-plum-700" htmlFor="adminKey" title="Yazma işlemleri için API anahtarı">
              API Anahtarı
            </label>
            <input
              id="adminKey"
              type="password"
              value={key}
              disabled={!API_ENABLED}
              onChange={(event) => setKey(event.target.value)}
              title={API_ENABLED ? "Varsayılan: local-dev-key. Değiştirip Kaydet'e basın." : STATIC_MODE_MESSAGE}
              className="w-40 rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-brand-700 disabled:opacity-50"
            />
            <button
              onClick={saveKey}
              disabled={!API_ENABLED}
              title="Anahtarı tarayıcıda sakla"
              className="rounded-sm bg-brand-700 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-800 disabled:opacity-50"
            >
              {saved ? 'Kaydedildi' : 'Kaydet'}
            </button>
          </div>
        </header>

        {!API_ENABLED && (
          <div className="border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900 lg:px-10">
            İçerikler yerel veri paketinden gösteriliyor. Canlı API bağlantısı için Vercel ortam değişkenlerine{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-semibold">VITE_API_URL</code> ekleyip siteyi yeniden dağıtın.
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto border-b border-line bg-white px-5 py-3 lg:hidden">
          {navigation.map(({ to, label, icon: Icon, hint }) => (
            <NavLink
              key={to}
              to={to}
              title={hint}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-2 rounded-sm px-3 py-2 text-xs ${
                  isActive ? 'bg-brand-700 text-white' : 'bg-surface text-plum-700'
                }`
              }
            >
              <Icon className="h-3 w-3" /> {label}
            </NavLink>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 lg:px-10 lg:py-12"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
