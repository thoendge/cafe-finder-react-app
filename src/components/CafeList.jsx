export default function CafeList({ cafes, selectedCafeId, onSelect, favorites, toggleFavorite }) {
  return (
    <ul className="cafe-list">
      {cafes.map((cafe) => {
        const selected = cafe.id === selectedCafeId
        const favorite = favorites.includes(cafe.id)

        return (
          <li
            key={cafe.id}
            className={selected ? 'cafe-item cafe-item--active' : 'cafe-item'}
          >
            <button className="cafe-link" onClick={() => onSelect(cafe)}>
              <div>
                <h3>{cafe.name}</h3>
                <p>{cafe.address}</p>
              </div>
              <span className="cafe-meta">{cafe.position.lat.toFixed(4)}, {cafe.position.lon.toFixed(4)}</span>
            </button>
            <button
              className={favorite ? 'favorite-toggle active' : 'favorite-toggle'}
              onClick={() => toggleFavorite(cafe.id)}
              aria-label={favorite ? 'Favorit entfernen' : 'Als Favorit markieren'}
            >
              ★
            </button>
          </li>
        )
      })}
    </ul>
  )
}
