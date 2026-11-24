import { useEffect, useState } from 'react'
import { CheckCircle2, Save } from 'lucide-react'

export default function JsonEditor({ value, onSave, title = 'İçerik', description }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [ok, setOk] = useState(false)

  useEffect(() => {
    setText(JSON.stringify(value || {}, null, 2))
  }, [value])

  const save = async () => {
    setError('')
    setOk(false)
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch (parseError) {
      setError(`Geçersiz JSON: ${parseError.message}`)
      return
    }
    setSaving(true)
    try {
      await onSave(parsed)
      setOk(true)
      window.setTimeout(() => setOk(false), 2000)
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="rounded-sm border border-line bg-white">
      <div className="border-b border-line px-6 py-5">
        <h2 className="font-display text-xl font-bold text-plum-900">{title}</h2>
        {description && <p className="mt-1 text-sm text-plum-700">{description}</p>}
      </div>
      <div className="p-6">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck={false}
          rows={28}
          className="w-full rounded-sm border border-line bg-surface p-4 font-mono text-xs leading-relaxed text-plum-900 outline-none focus:border-brand-700"
        />
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        <div className="mt-5 flex items-center gap-4">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
          >
            <Save className="h-4 w-4" /> {saving ? 'Kaydediliyor…' : 'API’ye Kaydet'}
          </button>
          {ok && (
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
              <CheckCircle2 className="h-4 w-4" /> Kaydedildi
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
