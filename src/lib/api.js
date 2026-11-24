export const API_BASE = import.meta.env.VITE_API_URL || '/api'

// Yerel yüklemeler API tarafında tutulur. `/uploads/...` yollarını
// API Base üzerinden servis edilen medya yoluna dönüştürür.
export function mediaUrl(src) {
  if (!src) return ''
  const value = String(src)
  if (
    /^(https?:|data:|blob:)/.test(value) ||
    value.startsWith('/assets/') ||
    value.startsWith('/api/media/') ||
    value.startsWith('/media/')
  ) {
    return value
  }
  if (value.startsWith('/uploads/')) {
    return `${API_BASE}/media${value.slice('/uploads'.length)}`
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
  const adminKey = localStorage.getItem('adminKey') || 'local-dev-key'
  return fetch(`${API_BASE}${path}`, { headers: { 'x-admin-key': adminKey } }).then(parse)
}

export function apiWrite(path, { method = 'POST', body, adminKey } = {}) {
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
