import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Info, Plus, Trash2, Upload } from 'lucide-react'
import { API_BASE, mediaUrl } from '../../lib/api'

export const inputClass =
  'w-full rounded-sm border border-line bg-white px-3 py-2.5 text-sm text-plum-900 outline-none transition focus:border-brand-700 focus:ring-1 focus:ring-brand-100'

export function Hint({ text }) {
  if (!text) return null
  return (
    <span className="group relative inline-flex align-middle" tabIndex={0} title={text}>
      <Info className="h-3.5 w-3.5 shrink-0 text-brand-300" />
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-56 -translate-x-1/2 rounded-sm bg-plum-900 px-3 py-2 text-xs font-normal leading-relaxed text-white opacity-0 shadow-xl transition group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {text}
      </span>
    </span>
  )
}

export function Field({ label, hint, help, children, className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 text-sm font-semibold text-plum-900">
        <span>{label}</span>
        <Hint text={hint} />
      </div>
      <div className="mt-2">{children}</div>
      {help && <p className="mt-1.5 text-xs leading-relaxed text-plum-700/70">{help}</p>}
    </div>
  )
}

export function Input(props) {
  const { className = '', ...rest } = props
  return <input {...rest} className={`${inputClass} ${className}`} />
}

let mediaListCache = null

export function notifyMediaUploaded() {
  mediaListCache = null
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('media-uploaded'))
}

export function MediaPicker({ value = '', onChange }) {
  const [items, setItems] = useState(mediaListCache || [])

  useEffect(() => {
    const load = () => {
      if (mediaListCache) {
        setItems(mediaListCache)
        return
      }
      const adminKey = localStorage.getItem('adminKey') || 'local-dev-key'
      fetch(`${API_BASE}/uploads`, { headers: { 'x-admin-key': adminKey } })
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error('Medya listesi alınamadı'))))
        .then((list) => {
          mediaListCache = list
          setItems(list)
        })
        .catch(() => setItems([]))
    }
    load()
    window.addEventListener('media-uploaded', load)
    return () => window.removeEventListener('media-uploaded', load)
  }, [])

  if (!items.length) return null

  return (
    <div className="mt-3">
      <p className="mb-1.5 text-[11px] font-semibold text-plum-700">Medyadan seç</p>
      <div className="flex gap-2 overflow-x-auto rounded-sm border border-line bg-surface p-2">
        {items.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onChange(item.url)}
            title={item.name}
            aria-label={`${item.name} görselini seç`}
            className={`h-12 w-16 shrink-0 overflow-hidden rounded-sm border-2 transition ${
              value === item.url ? 'border-brand-700' : 'border-transparent hover:border-brand-300'
            }`}
          >
            <img src={mediaUrl(item.url)} alt={item.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function ImageField({ label, hint, value = '', onChange }) {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const upload = async () => {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const adminKey = localStorage.getItem('adminKey') || 'local-dev-key'
      const body = new FormData()
      body.append('file', file)
      const response = await fetch(`${API_BASE}/uploads`, {
        method: 'POST',
        headers: { 'x-admin-key': adminKey },
        body,
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Yükleme hatası')
      onChange(result.url)
      notifyMediaUploaded()
      setFile(null)
    } catch (uploadError) {
      setError(uploadError.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <Field label={label} hint={hint}>
      {value && (
        <div className="mb-2 flex items-center gap-3 rounded-sm bg-surface p-2">
          <img src={mediaUrl(value)} alt="Seçili görsel" className="h-12 w-16 rounded-sm object-cover" />
          <span className="truncate font-mono text-[11px] text-plum-700">{value}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
          title="Yüklenecek görseli seçin"
          className="max-w-full text-xs text-plum-700"
        />
        <button
          type="button"
          onClick={upload}
          disabled={!file || uploading}
          title="Görseli API uploads klasörüne yükle"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-brand-300 px-3 py-2 text-xs font-semibold text-brand-700 disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" /> {uploading ? 'Yükleniyor…' : 'Yükle'}
        </button>
      </div>
      <MediaPicker value={value} onChange={onChange} />
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="/uploads/ornek.jpg"
        className="mt-2 font-mono text-xs"
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </Field>
  )
}

export function Textarea({ rows = 4, className = '', ...rest }) {
  return <textarea {...rest} rows={rows} className={`${inputClass} resize-y ${className}`} />
}

export function Select({ children, className = '', ...rest }) {
  return (
    <select {...rest} className={`${inputClass} ${className}`}>
      {children}
    </select>
  )
}

export function Toggle({ checked, onChange, label, hint }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-brand-700' : 'bg-line'}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </button>
      <span className="flex items-center gap-2 text-sm text-plum-900">
        {label} <Hint text={hint} />
      </span>
    </div>
  )
}

export function Panel({ title, hint, description, children, className = '' }) {
  return (
    <section className={`rounded-sm border border-line bg-white ${className}`}>
      <div className="border-b border-line px-6 py-5">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-lg font-bold text-plum-900">{title}</h2>
          <Hint text={hint} />
        </div>
        {description && <p className="mt-1 text-sm text-plum-700">{description}</p>}
      </div>
      <div className="space-y-5 p-6">{children}</div>
    </section>
  )
}

export function StringList({ label, hint, value = [], onChange, placeholder = '' }) {
  const update = (index, text) => onChange(value.map((item, i) => (i === index ? text : item)))
  const remove = (index) => onChange(value.filter((_, i) => i !== index))
  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-semibold text-plum-900">
        {label} <Hint text={hint} />
      </div>
      <div className="mt-2 space-y-2">
        {value.map((item, index) => (
          <div key={index} className="flex items-start gap-2">
            <Input value={item} onChange={(e) => update(index, e.target.value)} placeholder={placeholder} />
            <button
              type="button"
              onClick={() => remove(index)}
              title="Bu satırı sil"
              className="rounded-sm border border-line p-2.5 text-plum-700 hover:border-red-300 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, ''])}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
      >
        <Plus className="h-3.5 w-3.5" /> Satır ekle
      </button>
    </div>
  )
}

export function Repeatable({
  label,
  hint,
  value = [],
  onChange,
  create = () => ({}),
  addLabel = 'Ekle',
  children,
}) {
  const patch = (index, changes) =>
    onChange(value.map((item, i) => (i === index ? { ...item, ...changes } : item)))

  const move = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= value.length) return
    const next = [...value]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  const remove = (index) => onChange(value.filter((_, i) => i !== index))

  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-semibold text-plum-900">
        {label} <Hint text={hint} />
      </div>
      <div className="mt-3 space-y-3">
        {value.map((item, index) => (
          <div key={item._key || index} className="rounded-sm border border-line bg-surface p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-xs font-bold tracking-wider text-brand-700">
                {index + 1}. kayıt
              </span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => move(index, -1)} title="Yukarı taşı" className="rounded-sm border border-line bg-white p-1.5 text-plum-700">
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => move(index, 1)} title="Aşağı taşı" className="rounded-sm border border-line bg-white p-1.5 text-plum-700">
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => remove(index)} title="Bu kaydı sil" className="rounded-sm border border-line bg-white p-1.5 text-red-600">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {children(item, (changes) => patch(index, changes), index)}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, create()])}
        className="mt-4 inline-flex items-center gap-1.5 rounded-sm border border-dashed border-brand-300 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
      >
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  )
}

export function FormActions({ onSave, saving, onCancel, saveLabel = 'Değişiklikleri Kaydet' }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="rounded-sm bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
      >
        {saving ? 'Kaydediliyor…' : saveLabel}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel} className="rounded-sm border border-line px-6 py-3 text-sm font-semibold text-plum-700">
          Vazgeç
        </button>
      )}
      <span className="text-xs text-plum-700/70">Kaydettikten sonra site otomatik güncellenir.</span>
    </div>
  )
}

export function AdvancedJson({ value, onSave, openLabel = 'Gelişmiş JSON düzenleyici' }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [ok, setOk] = useState(false)

  useEffect(() => {
    setText(JSON.stringify(value || {}, null, 2))
  }, [value])

  return (
    <details className="rounded-sm border border-line bg-white p-5">
      <summary className="cursor-pointer text-sm font-semibold text-brand-700">
        {openLabel} <Hint text="İleri düzey kullanım için tüm alanı ham JSON olarak düzenleyebilirsiniz. Form alanlarıyla aynı veriyi değiştirir." />
      </summary>
      <div className="mt-5">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={20}
          spellCheck={false}
          className={`${inputClass} font-mono text-xs`}
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button
          type="button"
          onClick={() => {
            try {
              onSave(JSON.parse(text))
              setError('')
              setOk(true)
              window.setTimeout(() => setOk(false), 1800)
            } catch (parseError) {
              setError(`Geçersiz JSON: ${parseError.message}`)
            }
          }}
          className="mt-3 rounded-sm bg-brand-700 px-4 py-2 text-sm font-semibold text-white"
        >
          JSON’u Kaydet
        </button>
        {ok && <span className="ml-3 text-sm text-brand-700">Kaydedildi</span>}
      </div>
    </details>
  )
}
