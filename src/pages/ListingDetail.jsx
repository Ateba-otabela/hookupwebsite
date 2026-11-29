import { useEffect, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Expand, Heart, MapPin, ShieldCheck, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import BookingModal from '../components/BookingModal.jsx'
import ListingCard from '../components/ListingCard.jsx'
import { useSite } from '../context/SiteContext.jsx'
import { listings } from '../data/listings.js'

export default function ListingDetail() {
  const { id } = useParams()
  const { favorites, toggleFavorite, myListings } = useSite()
  const listing = [...myListings, ...listings].find((item) => item.id === id)
  const [activePhoto, setActivePhoto] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  useEffect(() => {
    setActivePhoto(0)
    setLightboxOpen(false)
  }, [id])

  useEffect(() => {
    if (!lightboxOpen) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      const photoCount = listing?.gallery?.length || 1
      if (event.key === 'ArrowLeft') setActivePhoto((current) => (current - 1 + photoCount) % photoCount)
      if (event.key === 'ArrowRight') setActivePhoto((current) => (current + 1) % photoCount)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, listing?.gallery?.length, listing?.image])

  if (!listing) return <div className="shell empty-state"><h1>Anzeige nicht gefunden</h1><Link className="button button-orange" to="/anzeigen">Zurück zu den Anzeigen</Link></div>
  const saved = favorites.includes(listing.id)
  const gallery = listing.gallery?.length ? listing.gallery : [listing.image]
  const currentPhoto = gallery[Math.min(activePhoto, gallery.length - 1)]
  const previousPhoto = () => setActivePhoto((activePhoto - 1 + gallery.length) % gallery.length)
  const nextPhoto = () => setActivePhoto((activePhoto + 1) % gallery.length)

  return (
    <div className="detail-page shell">
      <Link className="back-link" to="/anzeigen"><ArrowLeft size={16} /> Alle Anzeigen</Link>
      <div className="detail-layout">
        <div className="profile-gallery" aria-label={`Fotogalerie von ${listing.name}`}>
          <div className="gallery-main">
            <img src={currentPhoto} alt={`${listing.name}, Fotografie ${activePhoto + 1} von ${gallery.length}`} />
            {gallery.length > 1 && <>
              <button className="gallery-arrow gallery-prev" type="button" aria-label="Vorheriges Foto" onClick={previousPhoto}><ChevronLeft size={24} /></button>
              <button className="gallery-arrow gallery-next" type="button" aria-label="Nächstes Foto" onClick={nextPhoto}><ChevronRight size={24} /></button>
            </>}
            <button className="gallery-expand" type="button" aria-label="Foto vergrößern" onClick={() => setLightboxOpen(true)}><Expand size={18} /></button>
            <span className="gallery-counter">{activePhoto + 1}/{gallery.length}</span>
          </div>
          <div className="gallery-thumbnails">
            {gallery.map((photo, index) => <button key={`${photo}-${index}`} type="button" className={index === activePhoto ? 'active' : ''} onClick={() => setActivePhoto(index)} aria-label={`Foto ${index + 1} anzeigen`}><img src={photo} alt="" loading="lazy" /></button>)}
          </div>
        </div>
        <aside className="detail-summary">
          <p className="eyebrow">Fiktives Profil</p>
          <div className="detail-title"><h1>{listing.name}, {listing.age}</h1>{listing.verified && <ShieldCheck size={22} />}</div>
          <p className="listing-location"><MapPin size={15} /> {listing.city}</p>
          <div className="detail-price">ab <strong>{listing.price} €</strong> / Stunde</div>
          <p>{listing.description}</p>
          <dl><div><dt>Rubrik</dt><dd>{listing.category}</dd></div><div><dt>Erreichbar</dt><dd>{listing.hours}</dd></div></dl>
          <button className="button button-orange full-button detail-book-button" type="button" onClick={() => setBookingOpen(true)}>BOOK NOW</button>
          <button className={`button full-button detail-save-button ${saved ? 'button-outline' : ''}`} onClick={() => toggleFavorite(listing.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Gespeichert' : 'Zur Merkliste'}</button>
        </aside>
      </div>
      {lightboxOpen && <div className="lightbox modal-backdrop" role="dialog" aria-modal="true" aria-label={`Vergrößerte Galerie von ${listing.name}`} onMouseDown={(event) => event.target === event.currentTarget && setLightboxOpen(false)}>
        <button className="lightbox-close" type="button" aria-label="Lightbox schließen" onClick={() => setLightboxOpen(false)}><X size={24} /></button>
        <button className="lightbox-arrow lightbox-prev" type="button" aria-label="Vorheriges Foto" onClick={previousPhoto}><ChevronLeft size={32} /></button>
        <img src={currentPhoto} alt={`${listing.name}, vergrößerte Fotografie ${activePhoto + 1}`} />
        <button className="lightbox-arrow lightbox-next" type="button" aria-label="Nächstes Foto" onClick={nextPhoto}><ChevronRight size={32} /></button>
        <span className="lightbox-counter">{activePhoto + 1}/{gallery.length}</span>
      </div>}
      <BookingModal listing={listing} open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <section className="section-block"><div className="section-heading"><h2>Das könnte dir gefallen</h2></div><div className="listing-grid">{listings.filter((item) => item.id !== listing.id).slice(0, 3).map((item) => <ListingCard key={item.id} listing={item} />)}</div></section>
    </div>
  )
}
