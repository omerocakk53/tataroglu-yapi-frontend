import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { FileText, Image, Newspaper, Wrench } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import DataTable from './DataTable'
import { Hint } from './ui/Form'

const headerWithHint = (label, hint) => (
  <span className="inline-flex items-center gap-1.5">
    {label} <Hint text={hint} />
  </span>
)

const pageColumns = [
  { accessorKey: 'title', header: headerWithHint('Sayfa', 'Sayfa adı ve URL anahtarı.'), cell: ({ getValue, row }) => <span className="font-semibold text-plum-900">{getValue()}<span className="ml-2 text-xs text-plum-700">/{row.original.slug}</span></span> },
  {
    accessorKey: 'status',
    header: headerWithHint('Durum', 'Yayında veya taslak.'),
    cell: ({ getValue }) => (
      <span className={`rounded-sm px-2 py-1 text-xs font-semibold ${getValue() === 'published' ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700'}`}>
        {getValue()}
      </span>
    ),
  },
  { accessorKey: 'order', header: headerWithHint('Sıra', 'Menüdeki görünme sırası.') },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => (
      <Link to={`/admin/pages/${row.original.slug}/edit`} className="text-sm font-semibold text-brand-700 hover:underline">
        Düzenle →
      </Link>
    ),
  },
]

function Kpi({ icon: Icon, label, value, to, hint }) {
  return (
    <Link to={to} title={hint} className="rounded-sm border border-line bg-white p-6 transition hover:border-brand-300">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-display text-xs tracking-[0.2em] text-brand-700 uppercase">
          {label} <Hint text={hint} />
        </span>
        <Icon className="h-5 w-5 text-brand-300" />
      </div>
      <p className="mt-6 font-display text-4xl font-extrabold text-plum-900">{value ?? '—'}</p>
    </Link>
  )
}

export default function AdminDashboard() {
  const pages = useApi('/pages?status=all')
  const projects = useApi('/projects')
  const services = useApi('/services')
  const news = useApi('/news')
  const media = useApi('/uploads')

  const counts = {
    pages: pages.data?.length,
    projects: projects.data?.length,
    services: services.data?.length,
    news: news.data?.length,
    media: media.data?.length,
  }

  const chartData = [
    { name: 'Sayfa', value: counts.pages || 0 },
    { name: 'Proje', value: counts.projects || 0 },
    { name: 'Hizmet', value: counts.services || 0 },
    { name: 'Haber', value: counts.news || 0 },
    { name: 'Medya', value: counts.media || 0 },
  ]

  return (
    <div>
      <p className="section-kicker">YÖNETİM PANELİ</p>
      <h1 className="section-title mt-4 text-4xl text-plum-900">Genel Bakış</h1>
      <p className="mt-3 text-plum-700">Tüm site içerikleri MongoDB’den, bu panel üzerinden yönetilir.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon={FileText} label="Sayfa" hint="API'de kayıtlı tüm sayfalar." value={counts.pages} to="/admin/pages" />
        <Kpi icon={FileText} label="Proje" hint="Yayındaki inşaat projeleri." value={counts.projects} to="/admin/projects" />
        <Kpi icon={Wrench} label="Hizmet" hint="Hizmet alanlarının sayısı." value={counts.services} to="/admin/services" />
        <Kpi icon={Newspaper} label="Haber" hint="Yayındaki haber yazıları." value={counts.news} to="/admin/news" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-3">
        <section className="rounded-sm border border-line bg-white p-6 xl:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-plum-900">İçerik dağılımı</h2>
            <Image className="h-4 w-4 text-brand-300" />
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#BAD5E9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#56183C' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#56183C' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#EEF6FC' }} />
                <Bar dataKey="value" fill="#386280" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-sm border border-line bg-white p-6 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-plum-900">Sayfalar</h2>
            <Link to="/admin/pages" className="text-sm font-semibold text-brand-700">
              Tümü →
            </Link>
          </div>
          <DataTable columns={pageColumns} data={pages.data || []} loading={pages.loading} />
        </section>
      </div>
    </div>
  )
}
