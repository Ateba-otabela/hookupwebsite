import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Accessibility, ArrowRight, ChevronDown, Heart, Menu, Search, UserRound, X } from 'lucide-react'
import { useSite } from '../context/SiteContext.jsx'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [city, setCity] = useState('')
  const navigate = useNavigate()
  const { user, favorites } = useSite()

  const search = (event) => {
    event.preventDefault()
    navigate(`/suche${city.trim() ? `?stadt=${encodeURIComponent(city.trim())}` : ''}`)
    setMenuOpen(false)
  }

  return <>
    <div className="site-note">Unabhängige Designstudie · Alle Personen und Anzeigen sind fiktiv.</div>
    <header className="site-header">
      <div className="header-main shell">
        <Link className="wordmark" to="/" aria-label="Nachtkarte Startseite"><span className="wordmark-star">✦</span> nachtkarte<span className="wordmark-dot">.</span></Link>
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Hauptnavigation">
          <Link to="/" onClick={() => setMenuOpen(false)}>Startseite</Link>
          <Link to="/anzeigen" onClick={() => setMenuOpen(false)}>Anzeigen</Link>
          <Link to="/news" onClick={() => setMenuOpen(false)}>Magazin</Link>
          <div className="nav-dropdown-wrap">
            <button className="nav-more" onClick={() => setMoreOpen(!moreOpen)}>Mehr <ChevronDown size={14} /></button>
            {moreOpen && <div className="nav-dropdown"><Link to="/orte" onClick={() => setMoreOpen(false)}>Städte entdecken</Link><Link to="/hilfe" onClick={() => setMoreOpen(false)}>Hilfe & FAQ</Link><Link to="/kontakt" onClick={() => setMoreOpen(false)}>Kontakt</Link></div>}
          </div>
        </nav>
        <div className="header-tools">
          <Link to="/konto/favoriten" aria-label={`Merkliste, ${favorites.length} gespeichert`} className="header-tool"><Heart size={17} /><span>Merkliste</span>{favorites.length > 0 && <b>{favorites.length}</b>}</Link>
          <Link to={user ? '/konto' : '/anmelden'} className="header-account"><UserRound size={17} /><span>{user ? 'Mein Konto' : 'Anmelden'}</span></Link>
        </div>
      </div>
      <div className="search-band">
        <form className="search-form shell" onSubmit={search}>
          <label htmlFor="header-city">WO WILLST DU HEUTE ABTAUCHEN?</label>
          <div className="location-input"><Search size={18} /><input id="header-city" value={city} onChange={(event) => setCity(event.target.value)} placeholder="PLZ, Ort oder Region" /><button type="button" title="Ort löschen" onClick={() => setCity('')}><X size={15} /></button></div>
          <button className="button button-orange search-submit" type="submit">Anzeigen finden <ArrowRight size={16} /></button>
          <button className="accessibility-button" type="button" title="Barrierefreiheit ein-/ausschalten" onClick={() => document.body.classList.toggle('large-type')}><Accessibility size={19} /><span>Barrierefrei</span></button>
        </form>
      </div>
    </header>
  </>
}

function Footer({ onCookieSettings }) {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div className="footer-brand"><Link className="wordmark wordmark-light" to="/">✦ nachtkarte<span className="wordmark-dot">.</span></Link><p>Entdecke Begegnungen in deiner Nähe.</p><span className="footer-disclaimer">Fiktive Profile · Demo ohne Vermittlung</span></div>
      <div><h3>Entdecken</h3><Link to="/anzeigen">Alle Anzeigen</Link><Link to="/orte">Städte entdecken</Link><Link to="/news">Magazin</Link></div>
      <div><h3>Dein Bereich</h3><Link to="/anmelden">Anmelden</Link><Link to="/anzeige-aufgeben">Anzeige aufgeben</Link><Link to="/konto/favoriten">Merkliste</Link></div>
      <div><h3>Service</h3><Link to="/hilfe">Hilfe & FAQ</Link><Link to="/kontakt">Kontakt</Link><Link to="/datenschutz">Datenschutz</Link><Link to="/impressum">Impressum</Link><button className="footer-cookie" onClick={onCookieSettings}>Cookie-Einstellungen</button></div>
    </div>
    <div className="footer-bottom"><div className="shell"><span>© 2026 Nachtkarte · Unabhängige Designstudie</span><span>Nur für Erwachsene ab 18 Jahren</span></div></div>
  </footer>
}

function ConsentDialogs({ cookieOpen, setCookieOpen }) {
  const [ageAccepted, setAgeAccepted] = useState(() => localStorage.getItem('nachtkarte:age') === 'yes')
  const [consent, setConsent] = useState(() => localStorage.getItem('nachtkarte:consent') || '')
  const [analytics, setAnalytics] = useState(false)

  const saveConsent = (value) => {
    localStorage.setItem('nachtkarte:consent', value)
    setConsent(value)
    setCookieOpen(false)
  }

  return <>
    {!ageAccepted && <div className="modal-backdrop age-backdrop"><section className="consent-dialog age-dialog" role="dialog" aria-modal="true" aria-labelledby="age-title"><div className="age-mark">18+</div><p className="eyebrow">Nachtkarte · Designstudie</p><h2 id="age-title">Ein Ort für Erwachsene.</h2><p>Diese unabhängige Designstudie enthält fiktive Anzeigen und richtet sich ausschließlich an Personen ab 18 Jahren.</p><button className="button button-orange full-button" onClick={() => { localStorage.setItem('nachtkarte:age', 'yes'); setAgeAccepted(true) }}>Ja, ich bin mindestens 18</button><Link className="age-exit" to="/hilfe">Nein, Seite verlassen</Link></section></div>}
    {ageAccepted && !consent && !cookieOpen && <div className="consent-reminder"><span>Deine Cookie-Einstellungen sind noch offen.</span><button onClick={() => setCookieOpen(true)}>Einstellungen</button></div>}
    {ageAccepted && cookieOpen && <div className="modal-backdrop"><section className="consent-dialog cookie-dialog" role="dialog" aria-modal="true" aria-labelledby="cookie-title"><button className="modal-close icon-button" aria-label="Schließen" onClick={() => setCookieOpen(false)}><X size={20} /></button><p className="eyebrow">Datenschutz & Komfort</p><h2 id="cookie-title">Dein Besuch, deine Wahl.</h2><p>Notwendige Speicherungen halten diese Demo funktionsfähig. Optionale Statistik bleibt ausgeschaltet, bis du zustimmst.</p><div className="cookie-option"><div><strong>Notwendige Speicherung</strong><small>Für Merkliste, Altersbestätigung und Demo-Konto.</small></div><span className="always-on">Immer aktiv</span></div><label className="cookie-option"><div><strong>Anonyme Nutzungsstatistik</strong><small>Hilft uns, die fiktive Oberfläche zu verbessern.</small></div><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /></label><div className="cookie-actions"><button className="button button-outline" onClick={() => saveConsent(analytics ? 'selected' : 'essential')}>Auswahl speichern</button><button className="button button-orange" onClick={() => saveConsent('all')}>Alle akzeptieren</button></div><p className="cookie-footnote">Frontend-Demo: Es werden keine Tracking-Cookies gesetzt.</p></section></div>}
  </>
}

export default function SiteLayout({ children }) {
  const [cookieOpen, setCookieOpen] = useState(false)
  return <>
    <Header />
    <main>{children}</main>
    <Footer onCookieSettings={() => setCookieOpen(true)} />
    <ConsentDialogs cookieOpen={cookieOpen} setCookieOpen={setCookieOpen} />
  </>
}