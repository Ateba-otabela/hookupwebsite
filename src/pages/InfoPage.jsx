import { Link } from 'react-router-dom'
import { cities } from '../data/listings.js'

const copy = {
  locations: { title: 'Städte entdecken', text: 'Durchstöbere Nachtkarte nach Orten in ganz Deutschland.', kind: 'locations' },
  contact: { title: 'Kontakt', text: 'Diese Seite ist eine unabhängige Designstudie. Für echte Anliegen kontaktiere bitte den jeweiligen Anbieter.' },
  help: { title: 'Hilfe & FAQ', text: 'Nachtkarte ist eine Frontend-Demo. Merkliste, Konto und Anzeigen werden lokal im Browser gespeichert.' },
  privacy: { title: 'Datenschutz', text: 'Diese Demo verwendet LocalStorage für Altersbestätigung, Merkliste und Demo-Anmeldung. Es werden keine Daten an einen Server gesendet.' },
  legal: { title: 'Impressum', text: 'Nachtkarte ist ein fiktives Projekt und keine reale Dienstleistung. Alle Profile und Angebote sind erfunden.' },
  news: { title: 'Nachtkarte Magazin', text: 'Stadtgeschichten, Stilhinweise und Tipps für entspanntes Entdecken.' },
  'not-found': { title: 'Seite nicht gefunden', text: 'Die angeforderte Seite existiert in dieser Demo nicht.' },
}

export default function InfoPage({ page }) {
  const content = copy[page] || copy['not-found']
  return (
    <div className="info-page shell">
      <section className="info-card">
        <p className="eyebrow">Nachtkarte</p><h1>{content.title}</h1><p>{content.text}</p>
        {content.kind === 'locations' && <div className="info-city-list">{cities.map((city) => <Link key={city} to={`/suche?stadt=${encodeURIComponent(city)}`}>{city}</Link>)}</div>}
        {page === 'help' && <div className="faq-list"><details open><summary>Ist Nachtkarte echt?</summary><p>Nein. Es handelt sich um eine unabhängige Designstudie mit fiktiven Profilen.</p></details><details><summary>Wo werden meine Daten gespeichert?</summary><p>Nur lokal in deinem Browser über LocalStorage.</p></details></div>}
        <Link className="text-link" to="/">Zur Startseite</Link>
      </section>
    </div>
  )
}
