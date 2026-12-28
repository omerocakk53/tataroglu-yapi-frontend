import { useState } from 'react'
import { Image as ImageIcon, Upload } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { API_ENABLED, apiUpload, mediaUrl, STATIC_MODE_MESSAGE } from '../lib/api'
import { Field, notifyMediaUploaded } from './ui/Form'

export default function AdminMedia() {
  const { data, loading, error, refetch } = useApi('/uploads')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  const upload = async () => {
    if (!API_ENABLED) {
      setMessage(STATIC_MODE_MESSAGE)
      return
    }
    if (!file) return
    setUploading(true)
    setMessage('')
    try {
      const result = await apiUpload(file)
      setMessage(`${result.url} yüklendi`)
      setFile(null)
      notifyMediaUploaded()
      refetch?.()
    } catch (uploadError) {
      setMessage(uploadError.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <p className="section-kicker">VARLIK YÖNETİMİ</p>
      <h1 className="section-title mt-4 text-4xl text-plum-900">Medya</h1>
      <p className="mt-3 text-plum-700">
        Yüklenen görseller yerel <code className="rounded bg-brand-50 px-1">api/uploads</code> klasöründe tutulur ve{' '}
        <code className="rounded bg-brand-50 px-1">/uploads</code>, <code className="rounded bg-brand-50 px-1">/media</code> ve{' '}
        <code className="rounded bg-brand-50 px-1">/api/media</code> üzerinden sunulur.
      </p>

      {!API_ENABLED && (
        <p className="mt-6 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {STATIC_MODE_MESSAGE} Aşağıda mevcut görselleri görüntüleyebilirsiniz.
        </p>
      )}

      <section className="mt-8 rounded-sm border border-line bg-white p-6">
        <div className="flex flex-wrap items-end gap-4">
          <Field
            label="Görsel seç"
            hint="JPEG, PNG, WebP, AVIF veya GIF; en fazla 5 MB."
            className="min-w-64 flex-1"
          >
            <input
              id="mediaFile"
              type="file"
              accept="image/*"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="block w-full text-sm text-plum-700"
            />
          </Field>
          <button
            onClick={upload}
            disabled={!API_ENABLED || !file || uploading}
            title="Seçilen görseli API uploads klasörüne yükle"
            className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            <Upload className="h-4 w-4" /> {uploading ? 'Yükleniyor…' : 'Yükle'}
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-brand-700">{message}</p>}
      </section>

      {error && <p className="mt-6 text-sm text-red-600">Medya listesi yüklenemedi: {error.message}</p>}
      {loading && <p className="mt-8 text-sm text-plum-700">Yükleniyor…</p>}
      {!loading && data?.length === 0 && (
        <p className="mt-8 text-sm text-plum-700">Henüz görsel yüklenmedi.</p>
      )}
      {!loading && data?.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {data.map((item) => (
            <div key={item.name} className="overflow-hidden rounded-sm border border-line bg-white">
              <img src={mediaUrl(item.url)} alt={item.name} loading="lazy" decoding="async" className="h-40 w-full object-cover" />
              <div className="p-3">
                <p className="truncate text-xs font-semibold text-plum-900">{item.name}</p>
                <p className="mt-1 font-mono text-[10px] text-brand-700">{item.url}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
