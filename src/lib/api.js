const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/rest/v1'

async function get(path) {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${path}`)
  }
  return res.json()
}

export function fetchResorts({ page = 1, limit = 12, q } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  })
  if (q) params.set('q', q)
  return get(`/resorts?${params.toString()}`)
}

export function fetchResort(id) {
  return get(`/resorts/${id}`)
}

export function fetchPackages(category) {
  const qs = category ? `?category=${encodeURIComponent(category)}` : ''
  return get(`/tour_packages${qs}`)
}