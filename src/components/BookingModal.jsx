import { useEffect, useState } from 'react'
import { CalendarDays, CheckCircle2, Clock3, X } from 'lucide-react'

const mockTimes = ['10:00', '12:30', '15:00', '18:30', '20:00', '22:30']

export default function BookingModal({ listing, open, onClose }) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (!open) return
    setConfirmed(false)
  }, [open, listing?.id])

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open || !listing) return null

  const minimumDate = new Date().toISOString().slice(0, 10)
  const complete = date && time && name.trim() && email.trim()

  const confirmBooking = (event) => {
    event.preventDefault()
    if (!complete) return
    const existing = JSON.parse(localStorage.getItem('nachtkarte:demo-bookings') || '[]')
    existing.push({
      id: `demo-${Date.now()}`,
      profileId: listing.id,
      profileName: listing.name,
      date,
      time,
      name,
      email,
      phone,
      message,
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem('nachtkarte:demo-bookings', JSON.stringify(existing))
    setConfirmed(true)
  }

  return (
    <div className="modal-backdrop booking-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close icon-button" type="button" aria-label="Buchungsfenster schließen" onClick={onClose}><X size={20} /></button>
        {confirmed ? (
          <div className="booking-confirmation">
            <CheckCircle2 size={48} />
            <p className="eyebrow">Demo-Bestätigung</p>
            <h2 id="booking-title">Anfrage vorgemerkt</h2>
            <p>Deine Demo-Buchung für <strong>{listing.name}</strong> wurde nur lokal in diesem Browser gespeichert.</p>
            <div className="confirmation-summary"><span>{date}</span><strong>{time} Uhr</strong></div>
            <p className="demo-disclaimer">Es wurde kein tatsächlicher Termin gebucht und keine Anfrage an eine reale Person gesendet.</p>
            <button type="button" className="button button-orange full-button" onClick={onClose}>Schließen</button>
          </div>
        ) : (
          <>
            <div className="booking-profile">
              <img src={listing.image} alt={`Fiktives Profil von ${listing.name}`} />
              <div><p className="eyebrow">Buchungsanfrage</p><h2 id="booking-title">{listing.name}</h2><span>{listing.city} · ab {listing.price} € / Std.</span></div>
            </div>
            <form className="booking-form" onSubmit={confirmBooking}>
              <div className="booking-fields">
                <label><span><CalendarDays size={15} /> Datum</span><input type="date" min={minimumDate} value={date} onChange={(event) => setDate(event.target.value)} required /></label>
                <fieldset className="time-picker"><legend><Clock3 size={15} /> Verfügbare Uhrzeit</legend><div>{mockTimes.map((slot) => <button key={slot} type="button" className={time === slot ? 'active' : ''} onClick={() => setTime(slot)}>{slot}</button>)}</div></fieldset>
                <label><span>Dein Name</span><input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Vor- und Nachname" /></label>
                <label><span>E-Mail</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="name@beispiel.de" /></label>
                <label><span>Telefon (optional)</span><input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+49..." /></label>
                <label className="booking-message"><span>Nachricht (optional)</span><textarea rows="3" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Kurze Nachricht zu deinem Wunsch..." /></label>
              </div>
              <aside className="booking-summary">
                <h3>Buchungsübersicht</h3>
                <dl><div><dt>Profil</dt><dd>{listing.name}</dd></div><div><dt>Datum</dt><dd>{date || 'Auswählen'}</dd></div><div><dt>Uhrzeit</dt><dd>{time ? `${time} Uhr` : 'Auswählen'}</dd></div><div><dt>Preis ab</dt><dd>{listing.price} €</dd></div></dl>
                <p>Frontend-Demo: Keine echte Buchung</p>
                <button type="submit" className="button button-orange full-button" disabled={!complete}>CONFIRM BOOKING</button>
              </aside>
            </form>
          </>
        )}
      </section>
    </div>
  )
}
