import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { apiWrite } from '../lib/api'
import JsonEditor from './JsonEditor'
import { PageLoading } from '../components/LoadingScreen'

function clean(page) {
  const { _id, __v, createdAt, updatedAt, ...rest } = page
  return rest
}

export default function AdminPageEditor() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(`/pages/${slug}?status=all`)

  if (loading) return <PageLoading />
  if (error) return <p className="text-sm text-red-600">Sayfa yüklenemedi: {error.message}</p>

  return (
    <div>
      <Link to="/admin/pages" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
        <ArrowLeft className="h-4 w-4" /> Sayfalara dön
      </Link>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker">SAYFA DÜZENLEYİCİ</p>
          <h1 className="section-title mt-4 text-4xl text-plum-900">{data.title}</h1>
          <p className="mt-3 text-plum-700">
            Bölüm tipleri: intro · grid · steps · split · text · stats · cta · collection
          </p>
        </div>
        <Link to={`/${slug}`} className="rounded-sm border border-brand-700 px-5 py-3 text-sm font-semibold text-brand-700">
          Siteyi görüntüle ↗
        </Link>
      </div>
      <div className="mt-8">
        <JsonEditor
          value={data}
          onSave={(value) => apiWrite(`/pages/${slug}`, { method: 'PUT', body: clean(value) })}
          title="Sayfa içeriği"
          description="Değişiklikler kaydedildiğinde Site anında API’den okur. Slug değiştirmeyin."
        />
      </div>
    </div>
  )
}
