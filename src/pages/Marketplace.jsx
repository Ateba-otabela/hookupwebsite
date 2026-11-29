import { useMemo, useState } from 'react'
import { Grid2X2, List, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { categories, listings } from '../data/listings.js'

export default function Marketplace() {
  const [params] = useSearchParams()
  const { myListings } = useSite()
  const initialCity = params.get('stadt') || ''
  const [city, setCity] = useState(initialCity)
  const [category, setCategory] = useState('Alle Anzeigen')
  const [radius, setRadius] = useState('25')
  const [view, setView] = useState('grid')

  const allListings = useMemo(() => [...myListings, ...listings], [myListings])

  const filtered = useMemo(() => allListings.filter((listing) =>
    (category === 'Alle Anzeigen' || listing.category === category) &&
    (!city || listing.city.toLowerCase().includes(city.toLowerCase()))
  ), [allListings, category, city])

  return (
    <div className="marketplace-page">
      <div className="marketplace-top shell">
        <form className="location-strip" onSubmit={(event) => event.preventDefault()}>
          <label><span>Wo</span><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Ort, PLZ oder Region" /></label>
          <label><span>Umkreis</span><select value={radius} onChange={(event) => setRadius(event.target.value)}><option value="10">10 km</option><option value="25">25 km</option><option value="50">50 km</option><option value="100">100 km</option></select></label>
          <button className="button button-orange" type="submit"><SlidersHorizontal size={16} /> Anzeigen</button>
        </form>

        <div className="filter-row">
          <div><small>Rubrik</small><div className="filter-chips">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
        </div>
      </div>

      <div className="shell marketplace-results">
        <div className="results-toolbar"><div><p className="eyebrow">Anzeigen in deiner Auswahl</p><h1>{filtered.length} Profile gefunden</h1></div><div className="view-toggle"><button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Kartenansicht"><Grid2X2 size={18} /></button><button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="Listenansicht"><List size={18} /></button></div></div>
        {filtered.length ? <div className={view === 'grid' ? 'listing-grid' : 'listing-list'}>{filtered.map((listing) => <ListingCard key={listing.id} listing={listing} horizontal={view === 'list'} />)}</div> : <div className="empty-state"><h2>Keine passenden Anzeigen</h2><p>Versuche eine andere Stadt oder Rubrik.</p><button className="button button-orange" onClick={() => { setCity(''); setCategory('Alle Anzeigen') }}>Filter zurücksetzen</button></div>}
      </div>
    </div>
  )
}
