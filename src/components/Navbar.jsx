import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-dot" />
        <div>
          <p className="brand-name">CityCafé Finder</p>
          <p className="brand-tag">Kaffee entdecken. Städte erleben.</p>
        </div>
      </div>

      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Suche
        </NavLink>
        <NavLink to="/map" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Karte
        </NavLink>
      </nav>
    </header>
  )
}
