import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { apiWrite } from '../lib/api'
import { useApi } from '../hooks/useApi'
import DataTable from './DataTable'
import ContentForm from './ContentForm'
import { Hint } from './ui/Form'

const configs = {
  projects: {
    endpoint: '/projects',
    title: 'Projeler',
    label: 'proje',
    empty: {
      title: '',
      slug: '',
      summary: '',
      body: '',
      meta: { category: 'Konut', location: '', year: '', area: '', scope: '', client: '', status: '' },
      status: 'published',
      featured: false,
      order: 0,
    },
    columns: [
      { accessorKey: 'title', header: 'Başlık', hint: 'Kartlarda ve detayda görünen ad.' },
      { accessorKey: 'meta.category', header: 'Kategori', hint: 'Liste rozetinde gösterilir.' },
      { accessorKey: 'status', header: 'Durum', hint: 'Taslak içerikler ziyaretçilere görünmez.' },
    ],
  },
  services: {
    endpoint: '/services',
    title: 'Hizmetler',
    label: 'hizmet',
    empty: { title: '', slug: '', summary: '', body: '', meta: { icon: 'Ruler' }, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', hint: 'Hizmet kartındaki ad.' },
      { accessorKey: 'meta.icon', header: 'İkon', hint: 'Kartta kullanılan görsel simge.' },
      { accessorKey: 'status', header: 'Durum', hint: 'Yayın durumu.' },
    ],
  },
  news: {
    endpoint: '/news',
    title: 'Haberler',
    label: 'haber',
    empty: { title: '', slug: '', summary: '', body: '', meta: { category: 'Süreç', date: '' }, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', hint: 'Haber kartındaki başlık.' },
      { accessorKey: 'meta.category', header: 'Kategori', hint: 'Haberin sınıflandırması.' },
      { accessorKey: 'status', header: 'Durum', hint: 'Yayın durumu.' },
    ],
  },
  references: {
    endpoint: '/references',
    title: 'Referanslar',
    label: 'referans',
    empty: { title: '', slug: '', summary: '', body: '', meta: {}, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', hint: 'Referansın görünen adı.' },
      { accessorKey: 'status', header: 'Durum', hint: 'Yayın durumu.' },
    ],
  },
}

function clean(item) {
  const { _id, __v, createdAt, updatedAt, ...rest } = item
  return rest
}

export default function AdminCollection({ type }) {
  const config = configs[type]
  const [editor, setEditor] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const { data: items, loading: listLoading, error, refetch } = useApi(`${config.endpoint}?status=all`)

  const columns = [
    ...config.columns.map((column) => ({
      ...column,
      header: () => (
        <span className="inline-flex items-center gap-1.5">
          {column.header} <Hint text={column.hint} />
        </span>
      ),
    })),
    {
      id: 'actions',
      header: 'İşlemler',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditor({ mode: 'edit', item: row.original })}
            title="Bu kaydın alanlarını form ile düzenle"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
          >
            <Pencil className="h-3.5 w-3.5" /> Düzenle
          </button>
          <button
            onClick={async () => {
              if (!window.confirm(`“${row.original.title}” kaydını silmek istiyor musunuz?`)) return
              await apiWrite(`${config.endpoint}/${row.original.slug}`, { method: 'DELETE' })
              setEditor(null)
              refetch()
            }}
            title="Kaydı kalıcı olarak sil"
            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" /> Sil
          </button>
        </div>
      ),
    },
  ]

  const save = async (value) => {
    setSaving(true)
    setMessage('')
    try {
      if (editor.mode === 'new') {
        await apiWrite(config.endpoint, { method: 'POST', body: clean(value) })
      } else {
        await apiWrite(`${config.endpoint}/${editor.item.slug}`, { method: 'PUT', body: clean(value) })
      }
      setMessage('Kayıt API’ye gönderildi.')
      refetch()
      window.setTimeout(() => setEditor(null), 500)
    } catch (saveError) {
      setMessage(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker">İÇERİK YÖNETİMİ</p>
          <h1 className="section-title mt-4 text-4xl text-plum-900">{config.title}</h1>
          <p className="mt-3 text-plum-700">Kayıtları alan alan formlarla düzenleyin; gelişmiş JSON modu da açık.</p>
        </div>
        <button
          onClick={() => setEditor({ mode: 'new', item: { ...config.empty } })}
          title={`Yeni ${config.label} kaydı oluştur`}
          className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <Plus className="h-4 w-4" /> Yeni {config.label}
        </button>
      </div>

      {error && <p className="mt-6 text-sm text-red-600">Liste yüklenemedi: {error.message}</p>}
      {message && <p className="mt-4 text-sm font-semibold text-brand-700">{message}</p>}

      <div className="mt-8">
        <DataTable columns={columns} data={items || []} loading={listLoading} />
      </div>

      {editor && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-plum-900/50 p-4 py-8">
          <div className="w-full max-w-5xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.2em] text-brand-100">
                  {editor.mode === 'new' ? 'YENİ KAYIT' : 'KAYIT DÜZENLEME'}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {editor.mode === 'new' ? `Yeni ${config.label}` : editor.item.title}
                </h2>
              </div>
              <button
                onClick={() => setEditor(null)}
                title="Düzenlemeyi kapat"
                className="rounded-sm bg-white p-2 text-plum-900"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ContentForm type={type} value={editor.item} onSave={save} saving={saving} />
          </div>
        </div>
      )}
    </div>
  )
}
