import { getStaticData } from './staticData'

export { getStaticData }

// Tek bağlantı noktası: VITE_API_URL.
// - Boşsa: API isteği yapılmaz, site src/data/static-content.json ile çalışır.
// - Doluysa (ör. https://api.ornek.com veya https://api.ornek.com/api): gerçek API kullanılır.
const rawApiUrl = String(import.meta.env.VITE_API_URL || '').trim()
const disabledValues = new Set(['false', '0', 'off', 'no'])

export const API_ENABLED = Boolean(rawApiUrl) && !disabledValues.has(rawApiUrl.toLowerCase())

function normalizeApiBase(value) {
  const cleaned = String(value || '').trim().replace(/\/+$/, '')
  if (!cleaned) return '/api'
  return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`
}

export const API_BASE = normalizeApiBase(API_ENABLED ? rawApiUrl : '/api')

export const STATIC_MODE_MESSAGE =
  "Site şu anda statik modda çalışıyor (API bağlantısı kapalı). Değişiklik kaydetmek için VITE_API_URL ortam değişkenine API adresini girip siteyi yeniden dağıtın."

// Yerel yüklemeler API tarafında tutulur. `/uploads/...` yollarını
// API modunda API medya yoluna, statik modda public/uploads altına dönüştürür.
export function mediaUrl(src) {
  if (!src) return ''
  const value = String(src).trim()
  if (!value) return ''
  if (/^(https?:|data:|blob:)/i.test(value) || value.startsWith('//')) {
    return value
  }
  if (value.startsWith('/assets/')) {
    return value
  }

  const mediaMatch = value.match(/^\/(?:api\/media|media|uploads)\/(.+)$/)
  if (mediaMatch) {
    return API_ENABLED ? `${API_BASE}/media/${mediaMatch[1]}` : `/uploads/${mediaMatch[1]}`
  }

  return value
}

async function parse(response) {
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.message || `API hatası (${response.status})`)
  }
  return data
}

export function apiGet(path) {
  if (!API_ENABLED) {
    return Promise.resolve().then(() => getStaticData(path))
  }
  const adminKey = localStorage.getItem('adminKey') || 'local-dev-key'
  return fetch(`${API_BASE}${path}`, { headers: { 'x-admin-key': adminKey } }).then(parse)
}

export function apiWrite(path, { method = 'POST', body, adminKey } = {}) {
  if (!API_ENABLED) {
    return Promise.reject(new Error(STATIC_MODE_MESSAGE))
  }
  const key = adminKey || localStorage.getItem('adminKey') || 'local-dev-key'
  return fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': key,
    },
    body: body ? JSON.stringify(body) : undefined,
  }).then(parse)
}

export function apiUpload(file, adminKey) {
  if (!API_ENABLED) {
    return Promise.reject(new Error(STATIC_MODE_MESSAGE))
  }
  const key = adminKey || localStorage.getItem('adminKey') || 'local-dev-key'
  const body = new FormData()
  body.append('file', file)
  return fetch(`${API_BASE}/uploads`, {
    method: 'POST',
    headers: { 'x-admin-key': key },
    body,
  }).then(parse)
}
