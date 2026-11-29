import { useState } from 'react'
import { ArrowRight, BadgeCheck, MapPin, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import ListingCard from '../components/ListingCard.jsx'
import { cities, cityImages, imageUrl, listings } from '../data/listings.js'

export default function Home() {
  const [city, setCity] = useState('')
  const navigate = useNavigate()

  return (
    <div className="home-page">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Unabhängige Begegnungsplattform</p>
          <h1>Entdecke deine Stadt neu.</h1>
          <p>Finde diskrete, stilvolle Gesellschaft in deiner Nähe. Die angezeigten Profile und Angebote sind ausschließlich fiktiv.</p>
          <form className="hero-search" onSubmit={(event) => { event.preventDefault(); navigate(`/suche${city.trim() ? `?stadt=${encodeURIComponent(city.trim())}` : ''}`) }}>
            <MapPin size={19} />
            <input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Ort, Region oder PLZ" aria-label="Ort suchen" />
            <button className="button button-orange" type="submit"><Search size={17} /> Suchen</button>
          </form>
          <div className="hero-points"><span><BadgeCheck size={16} /> 18+ Designstudie</span><span><BadgeCheck size={16} /> Fiktive Inhalte</span></div>
        </div>
        <div className="hero-visual">
          <img src="/assets/Images/hero.jpeg" alt="Fiktive Szene für Nachtkarte" />
          <div className="hero-card"><span>Aktuell in deiner Nähe</span><strong>8 inspirierende Profile</strong></div>
        </div>
      </section>

      <section className="feature-strip shell">
        <div><span>01</span><strong>Lokale Suche</strong><p>Nach Orten und Regionen filtern.</p></div>
        <div><span>02</span><strong>Merkliste</strong><p>Interesse direkt vormerken.</p></div>
        <div><span>03</span><strong>Einfach entdecken</strong><p>Klar, kompakt und mobilfreundlich.</p></div>
      </section>

      <section className="shell section-block">
        <div className="section-heading"><div><p className="eyebrow">Neue Eindrücke</p><h2>Aktuell auf Nachtkarte</h2></div><Link className="text-link" to="/anzeigen">Alle Anzeigen <ArrowRight size={16} /></Link></div>
        <div className="listing-grid">{listings.slice(0, 8).map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div>
      </section>

      <section className="shell section-block">
        <div className="section-heading"><div><p className="eyebrow">Deutschland entdecken</p><h2>Beliebte Städte</h2></div></div>
        <div className="city-grid">{cityImages.map(([name, photo]) => <Link className="city-card" key={name} to={`/suche?stadt=${encodeURIComponent(name)}`}><img src={imageUrl(photo, 600)} alt={`Stadtimpression ${name}`} /><span>{name}<ArrowRight size={17} /></span></Link>)}</div>
      </section>

      <section className="shell quick-cities">
        <h2>Mehr Orte entdecken</h2>
        <div>{cities.map((name) => <Link key={name} to={`/suche?stadt=${encodeURIComponent(name)}`}>{name}</Link>)}</div>
      </section>
    </div>
  )
}
