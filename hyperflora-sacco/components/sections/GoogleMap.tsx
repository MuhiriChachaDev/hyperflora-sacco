'use client'

import { useEffect, useRef } from 'react'
import { MapPin } from 'lucide-react'

export default function LeafletMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const isInitializedRef = useRef(false)

  useEffect(() => {
    // Only run on client side and prevent double initialization
    if (typeof window === 'undefined' || isInitializedRef.current) return

    // Dynamically import Leaflet
    import('leaflet').then((L) => {
      // Load Leaflet CSS
      if (!document.querySelector('#leaflet-css')) {
        const link = document.createElement('link')
        link.id = 'leaflet-css'
        link.rel = 'stylesheet'
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        document.head.appendChild(link)
      }

      if (!mapRef.current || isInitializedRef.current) return

      // Mark as initialized
      isInitializedRef.current = true

      // Initialize map centered on Kariki Farm
      const map = L.map(mapRef.current).setView([-0.012276, 37.121335], 14)

      // Add OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)

      // Custom marker icon
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: #DC2626;
            width: 40px;
            height: 40px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <div style="
              width: 12px;
              height: 12px;
              background: white;
              border-radius: 50%;
              transform: rotate(45deg);
            "></div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
      })

      // Add marker for Kariki Farm
      const marker = L.marker([-0.012276, 37.121335], { icon: customIcon }).addTo(map)

      // Add popup
      marker.bindPopup(`
        <div style="font-family: sans-serif; min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; color: #1A3C2E; font-size: 16px; font-weight: 600;">
            Kariki Farm, Nanyuki
          </h3>
          <p style="margin: 0 0 6px 0; color: #6B7280; font-size: 13px;">
            Hyperflora Regulated NWDT Society Ltd
          </p>
          <p style="margin: 0 0 6px 0; color: #6B7280; font-size: 13px;">
            📞 +254 757 701 852
          </p>
          <p style="margin: 0 0 8px 0; color: #6B7280; font-size: 12px;">
            GPS: -0.012276, 37.121335
          </p>
          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=-0.012276,37.121335" 
            target="_blank"
            rel="noopener noreferrer"
            style="color: #C9A84C; text-decoration: none; font-weight: 500; font-size: 13px;"
          >
            Get Directions →
          </a>
        </div>
      `).openPopup()

      mapInstanceRef.current = map
    })

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
        isInitializedRef.current = false
      }
    }
  }, [])

  return (
    <div className="relative w-full">
      <div
        ref={mapRef}
        className="w-full h-[500px] rounded-lg shadow-lg z-0"
        style={{ minHeight: '500px' }}
      />
      <div className="absolute top-4 left-4 bg-white px-4 py-3 rounded-md shadow-lg flex items-center z-[1000] pointer-events-none">
        <MapPin className="h-5 w-5 text-forest mr-2" />
        <div>
          <span className="font-semibold text-forest block text-sm">Kariki Farm, Nanyuki</span>
          <span className="text-xs text-muted">-0.012276, 37.121335</span>
        </div>
      </div>
    </div>
  )
}
