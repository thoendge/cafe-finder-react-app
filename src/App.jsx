import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Search from './pages/Search.jsx'
import MapView from './pages/MapView.jsx'
import Navbar from './components/Navbar.jsx'
import { geocodeCity, fetchCafesByLocation } from './services/api.js'
import './App.css'

const DEFAULT_CITY = 'Berlin'

function App() {
  const [city, setCity] = useState(DEFAULT_CITY)
  const [cityQuery, setCityQuery] = useState(DEFAULT_CITY)
  const [center, setCenter] = useState({ lat: 52.52, lon: 13.405 })
  const [cafes, setCafes] = useState([])
  const [selectedCafe, setSelectedCafe] = useState(null)
  const [filterName, setFilterName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('citycafe-favorites')) ?? []
    } catch {
      return []
    }
  })

  useEffect(() => {
    loadCityCafes(DEFAULT_CITY)
  }, [])

  useEffect(() => {
    localStorage.setItem('citycafe-favorites', JSON.stringify(favorites))
  }, [favorites])

  const filteredCafes = useMemo(() => {
    const query = filterName.trim().toLowerCase()
    if (!query) return cafes
    return cafes.filter((cafe) => cafe.name.toLowerCase().includes(query))
  }, [cafes, filterName])

  useEffect(() => {
    if (!filteredCafes.length) {
      setSelectedCafe(null)
      return
    }

    if (!selectedCafe || !filteredCafes.some((cafe) => cafe.id === selectedCafe.id)) {
      setSelectedCafe(filteredCafes[0])
    }
  }, [filteredCafes, selectedCafe])

  async function loadCityCafes(searchCity) {
    if (!searchCity?.trim()) {
      setError('Bitte gib eine Stadt ein.')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')
    setFilterName('')

    try {
      const location = await geocodeCity(searchCity)
      setCity(location.displayName || searchCity)
      setCenter({ lat: location.lat, lon: location.lon })

      const results = await fetchCafesByLocation({ lat: location.lat, lon: location.lon })
      setCafes(results)

      if (!results.length) {
        setMessage(`Keine Cafés in ${searchCity} gefunden.`)
      }
    } catch (err) {
      setError(err?.message || 'Unbekannter Fehler beim Laden der Cafés.')
      setCafes([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => loadCityCafes(cityQuery)
  const handleSelect = (cafe) => {
    if (!cafe || !cafe.position || cafe.position.lat == null || cafe.position.lon == null) return
    setSelectedCafe(cafe)
  }
  const handleToggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favoriteId) => favoriteId !== id) : [...prev, id],
    )

  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <main className="page-shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/search"
              element={
                <Search
                  city={city}
                  cityQuery={cityQuery}
                  onCityQueryChange={setCityQuery}
                  onCitySearch={handleSearch}
                  filterName={filterName}
                  onFilterNameChange={setFilterName}
                  cafes={filteredCafes}
                  loading={loading}
                  error={error}
                  selectedCafeId={selectedCafe?.id}
                  onSelect={handleSelect}
                  favorites={favorites}
                  toggleFavorite={handleToggleFavorite}
                  message={message}
                />
              }
            />
            <Route
              path="/map"
              element={
                <MapView
                  city={city}
                  center={center}
                  cafes={filteredCafes}
                  loading={loading}
                  error={error}
                  selectedCafe={selectedCafe}
                  selectedCafeId={selectedCafe?.id}
                  onSelect={handleSelect}
                  favorites={favorites}
                  toggleFavorite={handleToggleFavorite}
                  message={message}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
