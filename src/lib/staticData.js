import snapshot from '../data/static-content.json'

const siteDefaults = {
  key: 'site',
  brand: 'Tataroğlu Yapı',
  logo: '/assets/logo.jpg',
  tagline: 'Temelden teslime, tek ekip.',
  contact: {
    email: 'info@tataroglu.com',
    phone: '',
    whatsapp: '',
    address: 'Türkiye',
    hours: '',
  },
  navigation: [],
  footer: { description: '', columns: [], copyright: '' },
  seo: { title: 'Tataroğlu Yapı', description: '' },
  slider: { enabled: false, interval: 6500, items: [] },
}

function clone(value) {
  return structuredClone(value)
}

function notFound(message) {
  const error = new Error(message)
  error.status = 404
  return error
}

function isPublished(item) {
  return (item?.status || 'published') === 'published'
}

function decodeSegment(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function sortContent(items) {
  return [...items].sort((a, b) => {
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0)
    if (orderDiff) return orderDiff
    const featuredDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    if (featuredDiff) return featuredDiff
    return String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
  })
}

// Express API route'larıyla aynı yanıt şeklini ve filtreleri döndürür;
// hiçbir ağ isteği yapmaz.
export function getStaticData(path) {
  const url = new URL(String(path || ''), 'http://static.local')
  let pathname = url.pathname.replace(/\/+$/, '') || '/'
  if (pathname === '/api') pathname = '/'
  else if (pathname.startsWith('/api/')) pathname = pathname.slice(4)

  const query = url.searchParams
  const allStatus = query.get('status') === 'all'

  if (pathname === '/site') {
    const site = snapshot.site || {}
    return clone({
      ...siteDefaults,
      ...site,
      contact: { ...siteDefaults.contact, ...(site.contact || {}) },
      footer: { ...siteDefaults.footer, ...(site.footer || {}) },
      seo: { ...siteDefaults.seo, ...(site.seo || {}) },
      slider: { ...siteDefaults.slider, ...(site.slider || {}) },
    })
  }

  if (pathname === '/uploads') {
    return clone(snapshot.uploads || [])
  }

  const segments = pathname.split('/').filter(Boolean).map(decodeSegment)

  if (segments[0] === 'pages') {
    const pages = snapshot.pages || []
    if (segments.length === 1) {
      return pages
        .filter((page) => allStatus || isPublished(page))
        .map((page) => ({
          _id: page._id,
          slug: page.slug,
          title: page.title,
          order: page.order,
          status: page.status,
        }))
        .sort(
          (a, b) =>
            (Number(a.order) || 0) - (Number(b.order) || 0) ||
            String(a.title || '').localeCompare(String(b.title || ''), 'tr'),
        )
    }
    if (segments.length === 2) {
      const page = pages.find(
        (item) => item.slug === segments[1] && (allStatus || isPublished(item)),
      )
      if (!page) throw notFound('Sayfa bulunamadı')
      return clone(page)
    }
  }

  const collection = snapshot.collections?.[segments[0]]
  if (collection && segments.length >= 1 && segments.length <= 2) {
    if (segments.length === 2) {
      const item = collection.find(
        (entry) => entry.slug === segments[1] && (allStatus || isPublished(entry)),
      )
      if (!item) throw notFound('İçerik bulunamadı')
      return clone(item)
    }

    let items = collection.filter((item) => allStatus || isPublished(item))
    if (query.get('featured') === 'true') items = items.filter((item) => item.featured === true)
    const category = query.get('category')
    if (category) items = items.filter((item) => item.meta?.category === category)

    const limit = Math.min(Number.parseInt(query.get('limit'), 10) || 50, 100)
    return clone(sortContent(items).slice(0, limit))
  }

  throw notFound('İçerik bulunamadı')
}
