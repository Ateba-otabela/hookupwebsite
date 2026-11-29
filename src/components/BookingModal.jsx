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
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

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

  const confirmBooking = async (event) => {
    event.preventDefault()
    if (!complete || isSending) return

    setIsSending(true)
    setSubmitError('')
    try {
      const response = await fetch('https://formsubmit.co/ajax/atebapatrice22@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Anfrage für ${listing.name}`,
          _template: 'table',
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          phone: phone.trim() || 'Nicht angegeben',
          profile: listing.name,
          city: listing.city,
          date,
          time,
          message: message.trim() || 'Keine zusätzliche Nachricht',
        }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
        throw new Error(result?.message || 'Die Anfrage konnte nicht versendet werden. Bitte prüfe die Verbindung und die FormSubmit-Aktivierung.')
      }
      setConfirmed(true)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Die Anfrage konnte nicht versendet werden. Bitte versuche es erneut.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="modal-backdrop booking-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close icon-button" type="button" aria-label="Buchungsfenster schließen" onClick={onClose}><X size={20} /></button>
        {confirmed ? (
          <div className="booking-confirmation">
            <CheckCircle2 size={48} />
            <p className="eyebrow">Demo-Bestätigung</p>
            <h2 id="booking-title">Anfrage gesendet</h2>
            <p>Deine Anfrage für <strong>{listing.name}</strong> wurde von FormSubmit angenommen und an den Website-Betreiber weitergeleitet.</p>
            <div className="confirmation-summary"><span>{date}</span><strong>{time} Uhr</strong></div>
            <p className="demo-disclaimer">Das ist keine bestätigte Buchung. Die Profile auf dieser Website sind fiktiv.</p>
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
                <p>Deine Angaben werden per FormSubmit an atebapatrice22@gmail.com gesendet. Beim ersten Versand muss die Empfängeradresse über die Aktivierungs-E-Mail bestätigt werden.</p>
                {submitError && <p className="booking-submit-error" role="alert" aria-live="assertive">{submitError}</p>}
                <button type="submit" className="button button-orange full-button" disabled={!complete || isSending}>{isSending ? 'SENDING…' : 'SEND REQUEST'}</button>
              </aside>
            </form>
          </>
        )}
      </section>
    </div>
  )
}
