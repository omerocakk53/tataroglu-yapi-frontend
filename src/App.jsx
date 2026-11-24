import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteContext } from './context/SiteContext'
import { useApi } from './hooks/useApi'
import { LoadingScreen } from './components/LoadingScreen'
import Layout from './components/Layout'
import PageRoute from './pages/PageRoute'
import DetailPage from './pages/DetailPage'
import NotFound from './pages/NotFound'
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'))
const AdminPages = lazy(() => import('./admin/AdminPages'))
const AdminPageEditor = lazy(() => import('./admin/AdminPageEditor'))
const AdminCollection = lazy(() => import('./admin/AdminCollection'))
const AdminSettings = lazy(() => import('./admin/AdminSettings'))
const AdminMedia = lazy(() => import('./admin/AdminMedia'))

const fallbackSite = {
  brand: 'Tataroğlu Yapı',
  logo: '/assets/logo.jpg',
  navigation: [],
  footer: { columns: [] },
  contact: {},
}

export default function App() {
  const { data: site, loading } = useApi('/site')

  if (loading) return <LoadingScreen />

  return (
    <SiteContext.Provider value={site || fallbackSite}>
      <BrowserRouter>
        <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="admin/*" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="pages" element={<AdminPages />} />
            <Route path="pages/:slug/edit" element={<AdminPageEditor />} />
            <Route path="projects" element={<AdminCollection type="projects" />} />
            <Route path="services" element={<AdminCollection type="services" />} />
            <Route path="news" element={<AdminCollection type="news" />} />
            <Route path="references" element={<AdminCollection type="references" />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          <Route element={<Layout />}>
            <Route index element={<PageRoute slug="home" />} />
            <Route path="hakkimizda" element={<PageRoute slug="hakkimizda" />} />
            <Route path="projelerimiz" element={<PageRoute slug="projelerimiz" />} />
            <Route path="projelerimiz/:slug" element={<DetailPage type="project" />} />
            <Route path="hizmetlerimiz" element={<PageRoute slug="hizmetlerimiz" />} />
            <Route path="hizmetlerimiz/:slug" element={<DetailPage type="service" />} />
            <Route path="surecimiz" element={<PageRoute slug="surecimiz" />} />
            <Route path="referanslar" element={<PageRoute slug="referanslar" />} />
            <Route path="haberler" element={<PageRoute slug="haberler" />} />
            <Route path="haberler/:slug" element={<DetailPage type="article" />} />
            <Route path="iletisim" element={<PageRoute slug="iletisim" />} />
            <Route path="kvkk" element={<PageRoute slug="kvkk" />} />
            <Route path="cerez-politikasi" element={<PageRoute slug="cerez-politikasi" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        </Suspense>
      </BrowserRouter>
    </SiteContext.Provider>
  )
}
