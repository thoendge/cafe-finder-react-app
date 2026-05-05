import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerUrl from 'leaflet/dist/images/marker-icon.png'
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png'

const defaultIcon = L.icon({
  iconUrl: markerUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const selectedIcon = L.divIcon({
  className: 'selected-marker-icon',
  html: '<div class="selected-marker"><span>★</span></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [1, -34],
})

L.Marker.prototype.options.icon = defaultIcon

function MapAutoCenter({ selectedCafe, center }) {
  const map = useMap()

  useEffect(() => {
    const position = selectedCafe?.position || center
    if (!position || position.lat == null || position.lon == null) return

    console.log('selectedCafe', selectedCafe)
    console.log('zooming to', position.lat, position.lon)
    map.setView([position.lat, position.lon], selectedCafe ? 15 : 13, {
      animate: true,
    })
  }, [selectedCafe, center, map])

  return null
}

function CafeMarker({ cafe, isActive, onSelect }) {
  const markerRef = useRef(null)

  useEffect(() => {
    if (isActive && markerRef.current) {
      markerRef.current.openPopup()
    }
  }, [isActive])

  return (
    <Marker
      ref={markerRef}
      position={[cafe.position.lat, cafe.position.lon]}
      icon={isActive ? selectedIcon : defaultIcon}
      eventHandlers={{
        click: () => onSelect(cafe),
      }}
    >
      <Popup>
        <strong>{cafe.name}</strong>
        <p>{cafe.address}</p>
      </Popup>
    </Marker>
  )
}

export default function Map({ cafes, center, selectedCafe, onSelect }) {
  const activeId = selectedCafe?.id

  return (
    <MapContainer center={[center.lat, center.lon]} zoom={13} scrollWheelZoom className="map-canvas">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {cafes.map((cafe) => {
        const position = cafe.position
        if (!position || position.lat == null || position.lon == null) return null

        const isActive = activeId === cafe.id

        return <CafeMarker key={cafe.id} cafe={cafe} isActive={isActive} onSelect={onSelect} />
      })}

      <MapAutoCenter selectedCafe={selectedCafe} center={center} />
    </MapContainer>
  )
}
