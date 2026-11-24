import { Link } from 'react-router-dom'
import { useApi } from '../hooks/useApi'
import DataTable from './DataTable'

const columns = [
  {
    accessorKey: 'title',
    header: 'Sayfa',
    cell: ({ getValue, row }) => (
      <span className="font-semibold text-plum-900">
        {getValue()} <span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span>
      </span>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Durum',
    cell: ({ getValue }) => (
      <span className={`rounded-sm px-2 py-1 text-xs font-semibold ${getValue() === 'published' ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700'}`}>
        {getValue()}
      </span>
    ),
  },
  { accessorKey: 'order', header: 'Sıra' },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => (
      <div className="flex items-center gap-4">
        <Link to={`/admin/pages/${row.original.slug}/edit`} className="text-sm font-semibold text-brand-700">
          Düzenle →
        </Link>
        <Link to={`/${row.original.slug}`} className="text-sm text-plum-700">
          Önizle
        </Link>
      </div>
    ),
  },
]

export default function AdminPages() {
  const { data, loading, error } = useApi('/pages?status=all')
  return (
    <div>
      <p className="section-kicker">İÇERİK YÖNETİMİ</p>
      <h1 className="section-title mt-4 text-4xl text-plum-900">Sayfalar</h1>
      <p className="mt-3 text-plum-700">
        Hero, bölümler ve SEO alanları dahil tüm sayfa içeriği API’den yönetilir.
      </p>
      {error && <p className="mt-6 text-sm text-red-600">Sayfalar yüklenemedi: {error.message}</p>}
      <div className="mt-8">
        <DataTable columns={columns} data={data || []} loading={loading} />
      </div>
    </div>
  )
}
