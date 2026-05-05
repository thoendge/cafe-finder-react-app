export default function SearchBar({
  city,
  onCityChange,
  onCitySearch,
  filterName,
  onFilterNameChange,
}) {
  return (
    <div className="search-panel">
      <div className="search-form">
        <label htmlFor="city-search">Stadt eingeben</label>
        <div className="input-row">
          <input
            id="city-search"
            type="text"
            value={city}
            placeholder="z. B. Berlin"
            onChange={(event) => onCityChange(event.target.value)}
          />
          <button className="primary-button" onClick={onCitySearch}>
            Suche starten
          </button>
        </div>
      </div>

      <div className="search-form">
        <label htmlFor="name-filter">Café-Name filtern</label>
        <input
          id="name-filter"
          type="text"
          value={filterName}
          placeholder="z. B. Kaffeehaus"
          onChange={(event) => onFilterNameChange(event.target.value)}
        />
      </div>
    </div>
  )
}
