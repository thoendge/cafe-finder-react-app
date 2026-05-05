import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <section className="hero-section page-card">
      <div className="hero-copy">
        <span className="eyebrow">Cafés in Städten entdecken</span>
        <h1>Finde die besten Cafés in deiner Stadt</h1>
        <p>
          Suche gezielt nach Cafés, filtere nach Namen und entdecke sie auf einer
          interaktiven Karte. Ideal für kurze Pausen, entspannte Meetings oder
          einen genussvollen Kaffee-Ausflug.
        </p>
        <div className="hero-actions">
          <button className="cta-button" onClick={() => navigate('/search')}>
            Café-Suche starten
          </button>
          <button className="secondary-button" onClick={() => navigate('/map')}>
            Karte öffnen
          </button>
        </div>
      </div>

      <div className="hero-info">
        <div className="feature-card">
          <h2>Live-Karte</h2>
          <p>Übersichtliche Kartenansicht mit Markern und Detailinfos.</p>
        </div>
        <div className="feature-card">
          <h2>Stadtbezogene Suche</h2>
          <p>Finde Cafés in jeder Stadt mit einer intelligenten Geocoding-Suche.</p>
        </div>
        <div className="feature-card">
          <h2>Einfache Filter</h2>
          <p>Suche nach Namen und markiere Lieblingscafés als Favoriten.</p>
        </div>
      </div>
    </section>
  )
}
