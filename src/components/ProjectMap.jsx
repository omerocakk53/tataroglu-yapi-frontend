import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

// Proje detayında, admin tarafından girilen koordinatı OpenStreetMap üzerinde gösterir.
export default function ProjectMap({ title = '', location = '', lat, lng }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)

  const latitude = Number(lat)
  const longitude = Number(lng)
  const hasCoords =
    Number.isFinite(latitude) && Number.isFinite(longitude) && (latitude !== 0 || longitude !== 0)

  useEffect(() => {
    if (!hasCoords || !containerRef.current || mapRef.current) return undefined

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    }).setView([latitude, longitude], 14)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap katkıda bulunanları',
    }).addTo(map)

    L.circleMarker([latitude, longitude], {
      radius: 9,
      color: '#ffffff',
      weight: 3,
      fillColor: '#386280',
      fillOpacity: 1,
    })
      .addTo(map)
      .bindPopup(`<strong>${escapeHtml(title)}</strong><br />${escapeHtml(location) || 'Proje konumu'}`)

    mapRef.current = map
    const timer = window.setTimeout(() => map.invalidateSize(), 120)

    return () => {
      window.clearTimeout(timer)
      map.remove()
      mapRef.current = null
    }
  }, [hasCoords, latitude, longitude, title, location])

  if (!hasCoords) return null

  return (
    <section className="mb-12" aria-label="Proje konumu">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-kicker">PROJE KONUMU</p>
          <p className="mt-1 text-xs text-plum-700">{location || 'Haritada göster'} · yaklaşık konum</p>
        </div>
        <a
          href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
        >
          Haritayı aç
        </a>
      </div>
      <div
        ref={containerRef}
        className="h-80 w-full rounded-sm border border-line bg-surface z-0 [&_.leaflet-container]:bg-surface"
      />
    </section>
  )
}
