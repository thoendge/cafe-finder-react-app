import CafeList from '../components/CafeList.jsx'
import Map from '../components/Map.jsx'

export default function MapView({
  city,
  center,
  cafes,
  onSelect,
  selectedCafe,
  selectedCafeId,
  favorites,
  toggleFavorite,
  loading,
  error,
  message,
}) {
  const activeCafe = selectedCafe || cafes.find((cafe) => cafe.id === selectedCafeId) || null

  return (
    <section className="page-card page-map-layout">
      <div className="section-header">
        <div>
          <p className="eyebrow">Interaktive Karte</p>
          <h1>Entdecke Cafés auf der Karte</h1>
          <p className="section-copy">
            Wähle ein Café aus der Liste aus oder klicke direkt auf einen Marker,
            um mehr Details zu sehen.
          </p>
        </div>
        <div className="map-status">
          <span>{city}</span>
          <strong>{cafes.length} Cafés</strong>
        </div>
      </div>

      <div className="map-grid">
        <div className="map-panel">
          <Map
            cafes={cafes}
            center={center}
            selectedCafe={activeCafe}
            onSelect={onSelect}
          />
        </div>

        <aside className="detail-panel">
          <div className="detail-card">
            <h2>Ausgewähltes Café</h2>
            {activeCafe ? (
              <>
                <div className="detail-title-row">
                  <h3>{activeCafe.name}</h3>
                  <button
                    className={favorites.includes(activeCafe.id) ? 'favorite-button active' : 'favorite-button'}
                    onClick={() => toggleFavorite(activeCafe.id)}
                  >
                    ★
                  </button>
                </div>
                <p className="detail-meta">{activeCafe.address}</p>
                {activeCafe.description ? (
                  <p>{activeCafe.description}</p>
                ) : (
                  <p className="detail-muted">Keine zusätzliche Beschreibung verfügbar.</p>
                )}
                <div className="detail-coordinates">
                  <span>Latitude: {activeCafe.position.lat.toFixed(5)}</span>
                  <span>Longitude: {activeCafe.position.lon.toFixed(5)}</span>
                </div>
              </>
            ) : (
              <p className="detail-muted">
                Wähle ein Café in der Liste oder auf der Karte aus, um Details zu sehen.
              </p>
            )}
          </div>

          <div className="detail-card detail-list-card">
            <h2>Liste der Cafés</h2>
            {loading ? (
              <div className="data-state">Lädt Karte und Liste…</div>
            ) : error ? (
              <div className="data-state data-state--error">{error}</div>
            ) : cafes.length === 0 ? (
              <div className="data-state">Keine Cafés zum Anzeigen.</div>
            ) : (
              <CafeList
                cafes={cafes}
                selectedCafeId={selectedCafeId}
                onSelect={onSelect}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}
