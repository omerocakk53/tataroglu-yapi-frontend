import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { apiWrite } from '../lib/api'
import SiteSettingsForm from './SiteSettingsForm'
import { PageLoading } from '../components/LoadingScreen'

function clean(site) {
  const { _id, __v, createdAt, updatedAt, ...rest } = site
  return rest
}

export default function AdminSettings() {
  const { data, loading, error } = useApi('/site')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  if (loading) return <PageLoading />
  if (error) return <p className="text-sm text-red-600">Ayarlar yüklenemedi: {error.message}</p>

  const save = async (value) => {
    setSaving(true)
    setMessage('')
    try {
      await apiWrite('/site', { method: 'PUT', body: clean(value) })
      setMessage('Site ayarları kaydedildi.')
    } catch (saveError) {
      setMessage(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <p className="section-kicker">YAPILANDIRMA</p>
      <h1 className="section-title mt-4 text-4xl text-plum-900">Site Ayarları</h1>
      <p className="mt-3 text-plum-700">Marka, menü, footer, iletişim ve SEO tek ekrandan yönetilir.</p>
      {message && <p className="mt-4 text-sm font-semibold text-brand-700">{message}</p>}
      <div className="mt-8">
        <SiteSettingsForm value={data} onSave={save} saving={saving} />
      </div>
    </div>
  )
}
