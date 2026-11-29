import { useState } from 'react'
import { Heart, MapPin, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSite } from '../context/SiteContext.jsx'
import BookingModal from './BookingModal.jsx'

export default function ListingCard({ listing, horizontal = false }) {
  const { favorites, toggleFavorite } = useSite()
  const navigate = useNavigate()
  const [bookingOpen, setBookingOpen] = useState(false)
  const saved = favorites.includes(listing.id)
  const openProfile = () => navigate(`/anzeigen/${listing.id}`)

  return <>
    <article
      className={`listing-card ${horizontal ? 'listing-card-horizontal' : ''}`}
      onClick={openProfile}
      onKeyDown={(event) => { if (event.key === 'Enter') openProfile() }}
      role="link"
      tabIndex={0}
      aria-label={`Profil von ${listing.name} in ${listing.city}`}
    >
    <div className="listing-image-wrap">
      <img className="listing-image" src={listing.image} alt={`Fiktives Profilfoto von ${listing.name}`} loading="lazy" />
      {listing.online && <span className="online-badge"><i /> Jetzt erreichbar</span>}
      <span className="fictional-badge">Fiktives Profil</span>
    </div>
    <button className={`favorite-button ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Aus Merkliste entfernen' : 'Zur Merkliste hinzufügen'} onClick={(event) => { event.stopPropagation(); toggleFavorite(listing.id) }}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
    <div className="listing-card-content">
      <div className="listing-card-heading"><h3>{listing.name}, {listing.age}</h3>{listing.verified && <ShieldCheck size={17} aria-label="Demo-Profil" />}</div>
      <p className="listing-location"><MapPin size={14} /> {listing.city}</p>
      <p className="listing-description">{listing.description}</p>
      <div className="listing-card-bottom"><span className="category-tag">{listing.category}</span><strong>ab {listing.price} € <small>/ Std.</small></strong></div>
      <button className="button button-orange listing-book-button" type="button" onClick={(event) => { event.stopPropagation(); setBookingOpen(true) }}>BOOK NOW</button>
    </div>
    </article>
    <BookingModal listing={listing} open={bookingOpen} onClose={() => setBookingOpen(false)} />
  </>
}