import { Link, useLocation } from 'react-router-dom'
import ListingCard from '../components/ListingCard.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { listings } from '../data/listings.js'

export default function Dashboard() {
  const { favorites, myListings, user, signOut, deleteListing } = useSite()
  const location = useLocation()
  const favoritesView = location.pathname.endsWith('/favoriten')
  const favoriteListings = listings.filter((listing) => favorites.includes(listing.id))
  if (!user) return <div className="shell account-page"><section className="account-card"><h1>Bitte melde dich an</h1><p>Dein persönlicher Bereich ist in dieser Demo lokal gespeichert.</p><Link className="button button-orange" to="/anmelden">Zum Login</Link></section></div>
  return (
    <div className="dashboard shell">
      <aside className="dashboard-nav"><p className="eyebrow">Mein Nachtkarte</p><h2>{user.name}</h2><Link to="/konto">Übersicht</Link><Link to="/konto/favoriten">Merkliste</Link><Link to="/anzeige-aufgeben">Anzeige aufgeben</Link><button onClick={signOut}>Abmelden</button></aside>
      <main className="dashboard-content">
        {favoritesView ? (
          <>
            <div className="section-heading"><div><p className="eyebrow">Dein Bereich</p><h1>Meine Merkliste</h1></div></div>
            {favoriteListings.length ? <div className="listing-grid">{favoriteListings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div> : <div className="small-empty"><p>Noch keine Anzeigen gespeichert.</p><Link className="button button-orange" to="/anzeigen">Anzeigen entdecken</Link></div>}
          </>
        ) : (
          <>
            <div className="section-heading"><div><p className="eyebrow">Dein Bereich</p><h1>Übersicht</h1></div></div>
            <div className="dashboard-stats"><div><strong>{favoriteListings.length}</strong><span>Merkliste</span></div><div><strong>{myListings.length}</strong><span>Eigene Anzeigen</span></div></div>
            <section className="section-block"><h2>Meine Anzeigen</h2>{myListings.length ? <div className="listing-grid">{myListings.map((listing) => <div key={listing.id}><ListingCard listing={listing} /><button className="button button-outline full-button" onClick={() => deleteListing(listing.id)}>Anzeige löschen</button></div>)}</div> : <div className="small-empty"><p>Noch keine Anzeige erstellt.</p><Link className="button button-orange" to="/anzeige-aufgeben">Anzeige aufgeben</Link></div>}</section>
            <section className="section-block"><h2>Meine Merkliste</h2>{favoriteListings.length ? <div className="listing-grid">{favoriteListings.slice(0, 4).map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div> : <p>Noch keine Anzeigen gespeichert.</p>}</section>
          </>
        )}
      </main>
    </div>
  )
}
