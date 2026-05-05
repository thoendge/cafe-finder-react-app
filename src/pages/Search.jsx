import SearchBar from '../components/SearchBar.jsx'
import CafeList from '../components/CafeList.jsx'

export default function Search({
  city,
  cityQuery,
  onCityQueryChange,
  onCitySearch,
  filterName,
  onFilterNameChange,
  cafes,
  loading,
  error,
  selectedCafeId,
  onSelect,
  favorites,
  toggleFavorite,
  message,
}) {
  return (
    <section className="page-card">
      <div className="section-header">
        <div>
          <p className="eyebrow">Café-Suche</p>
          <h1>Suche Cafés nach Stadt und Namen</h1>
          <p className="section-copy">
            Tippe eine Stadt ein, lasse die App Cafés laden und filtere die Liste
            in Echtzeit.
          </p>
        </div>
      </div>

      <SearchBar
        city={cityQuery}
        onCityChange={onCityQueryChange}
        onCitySearch={onCitySearch}
        filterName={filterName}
        onFilterNameChange={onFilterNameChange}
      />

      <div className="results-grid">
        <div className="result-summary">
          <div className="summary-row">
            <span className="summary-label">Aktuelle Stadt</span>
            <strong>{city}</strong>
          </div>
          <div className="summary-row">
            <span className="summary-label">Cafés gefunden</span>
            <strong>{cafes.length}</strong>
          </div>
        </div>

        <div className="result-card">
          {loading ? (
            <div className="data-state">Lädt Cafés…</div>
          ) : error ? (
            <div className="data-state data-state--error">{error}</div>
          ) : message ? (
            <div className="data-state">{message}</div>
          ) : cafes.length === 0 ? (
            <div className="data-state">Noch keine Cafés geladen.</div>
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
      </div>
    </section>
  )
}
