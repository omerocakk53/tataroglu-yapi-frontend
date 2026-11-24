export const API_BASE = import.meta.env.VITE_API_URL || '/api'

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
