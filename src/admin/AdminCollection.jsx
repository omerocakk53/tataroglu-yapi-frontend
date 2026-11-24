import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { apiWrite } from '../lib/api'
import { useApi } from '../hooks/useApi'
import DataTable from './DataTable'
import JsonEditor from './JsonEditor'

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
      { accessorKey: 'title', header: 'Başlık', cell: ({ getValue, row }) => <span className="font-semibold text-plum-900">{getValue()}<span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span></span> },
      { accessorKey: 'meta.category', header: 'Kategori' },
      { accessorKey: 'status', header: 'Durum' },
    ],
  },
  services: {
    endpoint: '/services',
    title: 'Hizmetler',
    label: 'hizmet',
    empty: { title: '', slug: '', summary: '', body: '', meta: { icon: 'Ruler' }, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', cell: ({ getValue, row }) => <span className="font-semibold text-plum-900">{getValue()}<span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span></span> },
      { accessorKey: 'meta.icon', header: 'İkon' },
      { accessorKey: 'status', header: 'Durum' },
    ],
  },
  news: {
    endpoint: '/news',
    title: 'Haberler',
    label: 'haber',
    empty: { title: '', slug: '', summary: '', body: '', meta: { category: 'Süreç', date: '' }, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', cell: ({ getValue, row }) => <span className="font-semibold text-plum-900">{getValue()}<span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span></span> },
      { accessorKey: 'meta.category', header: 'Kategori' },
      { accessorKey: 'status', header: 'Durum' },
    ],
  },
  references: {
    endpoint: '/references',
    title: 'Referanslar',
    label: 'referans',
    empty: { title: '', slug: '', summary: '', body: '', meta: {}, status: 'published', order: 0 },
    columns: [
      { accessorKey: 'title', header: 'Başlık', cell: ({ getValue, row }) => <span className="font-semibold text-plum-900">{getValue()}<span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span></span> },
      { accessorKey: 'status', header: 'Durum' },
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
  const { data: items, loading: listLoading, error, refetch } = useApi(`${config.endpoint}?status=all`)

  const reload = () => refetch()

  const columns = [
    ...config.columns,
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditor({ mode: 'edit', item: row.original })}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
          >
            <Pencil className="h-3.5 w-3.5" /> Düzenle
          </button>
          <button
            onClick={async () => {
              if (!window.confirm(`“${row.original.title}” kaydını silmek istiyor musunuz?`)) return
              await apiWrite(`${config.endpoint}/${row.original.slug}`, { method: 'DELETE' })
              setEditor(null)
              reload()
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" /> Sil
          </button>
        </div>
      ),
    },
  ]

  const save = async (value) => {
    if (editor.mode === 'new') {
      await apiWrite(config.endpoint, { method: 'POST', body: clean(value) })
    } else {
      await apiWrite(`${config.endpoint}/${editor.item.slug}`, { method: 'PUT', body: clean(value) })
    }
    setEditor(null)
    reload()
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker">İÇERİK YÖNETİMİ</p>
          <h1 className="section-title mt-4 text-4xl text-plum-900">{config.title}</h1>
          <p className="mt-3 text-plum-700">Kayıtları JSON olarak düzenleyip doğrudan API’ye kaydedebilirsiniz.</p>
        </div>
        <button
          onClick={() => setEditor({ mode: 'new', item: config.empty })}
          className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <Plus className="h-4 w-4" /> Yeni {config.label}
        </button>
      </div>

      {error && <p className="mt-6 text-sm text-red-600">Liste yüklenemedi: {error.message}</p>}

      <div className="mt-8">
        <DataTable columns={columns} data={items || []} loading={listLoading} />
      </div>

      {editor && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-plum-900/50 p-5 py-12">
          <div className="w-full max-w-3xl">
            <div className="mb-3 flex justify-end">
              <button
                onClick={() => setEditor(null)}
                className="rounded-sm bg-white p-2 text-plum-900"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <JsonEditor
              value={editor.item}
              onSave={save}
              title={`${editor.mode === 'new' ? 'Yeni' : 'Düzenle'}: ${config.label}`}
              description="Slug benzersiz olmalıdır. Mevcut kaydı düzenlerken slug değiştirmeyin."
            />
          </div>
        </div>
      )}
    </div>
  )
}
