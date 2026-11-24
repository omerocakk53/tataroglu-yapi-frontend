import { useApi } from '../hooks/useApi'
import { apiWrite } from '../lib/api'
import JsonEditor from './JsonEditor'
import { PageLoading } from '../components/LoadingScreen'

function clean(site) {
  const { _id, __v, createdAt, updatedAt, ...rest } = site
  return rest
}

export default function AdminSettings() {
  const { data, loading, error } = useApi('/site')

  if (loading) return <PageLoading />
  if (error) return <p className="text-sm text-red-600">Ayarlar yüklenemedi: {error.message}</p>

  return (
    <div>
      <p className="section-kicker">YAPILANDIRMA</p>
      <h1 className="section-title mt-4 text-4xl text-plum-900">Site Ayarları</h1>
      <p className="mt-3 text-plum-700">
        Marka, menü, footer, iletişim ve SEO varsayılanları tek kayıtta yönetilir.
      </p>
      <div className="mt-8">
        <JsonEditor
          value={data}
          onSave={(value) => apiWrite('/site', { method: 'PUT', body: clean(value) })}
          title="Site ayarları"
          description="Telefon, e-posta ve adres gerçek bilgilerle güncellendiğinde frontend otomatik yansır."
        />
      </div>
    </div>
  )
}
