import axios from 'axios'

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search'
const OVERPASS_URL = 'https://overpass-api.de/api/interpreter'

export async function geocodeCity(city) {
  const response = await axios.get(NOMINATIM_URL, {
    params: {
      q: city,
      format: 'json',
      limit: 1,
      addressdetails: 0,
    },
  })

  const result = response.data[0]
  if (!result) {
    throw new Error('Stadt nicht gefunden. Bitte überprüfe deine Eingabe.')
  }

  return {
    lat: Number(result.lat),
    lon: Number(result.lon),
    displayName: result.display_name,
  }
}

function normalizeElement(element) {
  const tags = element.tags || {}
  const lat = element.lat ?? element.center?.lat
  const lon = element.lon ?? element.center?.lon
  const name = tags.name || 'Unbekanntes Café'
  const address = [tags['addr:street'], tags['addr:housenumber'], tags['addr:city']]
    .filter(Boolean)
    .join(' ') || tags['addr:full'] || 'Adresse nicht verfügbar'

  return {
    id: `node-${element.id}`,
    name,
    address,
    lat,
    lon,
    description: tags.description || tags.cuisine || tags['opening_hours'] || '',
    position: { lat, lon },
  }
}

export async function fetchCafesByLocation({ lat, lon, radius = 1500 }) {
  const query = `[out:json];\nnode["amenity"="cafe"](around:${radius},${lat},${lon});\nout;`

  const response = await axios.post(OVERPASS_URL, query, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })

  const cafes = (response.data.elements || [])
    .map(normalizeElement)
    .filter((item) => item.lat != null && item.lon != null)

  return cafes
}
