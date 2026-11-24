import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="section-kicker">404</p>
      <h1 className="section-title mt-6 text-5xl text-plum-900">Bu sayfa bulunamadı.</h1>
      <p className="mt-5 text-plum-700">Aradığınız içerik kaldırılmış veya henüz yayınlanmamış olabilir.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-sm bg-brand-700 px-6 py-3 font-semibold text-white">
        <ArrowLeft className="h-4 w-4" /> Ana sayfaya dön
      </Link>
    </div>
  )
}
