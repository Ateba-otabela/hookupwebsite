import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useSite } from '../context/SiteContext.jsx'

export default function SubmitAd() {
  const { register, handleSubmit } = useForm()
  const { addListing } = useSite()
  const navigate = useNavigate()
  const submit = (data) => {
    const image = '/assets/profile.jpeg'
    addListing({
      name: data.name,
      age: Number(data.age),
      city: data.city,
      category: data.category,
      description: data.description,
      hours: data.hours || 'Nach Vereinbarung',
      price: data.price || '100',
      online: false,
      verified: false,
      image,
      gallery: [image],
      updated: 'Jetzt',
      features: ['Fiktive Demo-Anzeige'],
    })
    navigate('/konto')
  }
  return (
    <div className="submit-page shell">
      <section className="form-card wide-card">
        <p className="eyebrow">Lokale Demo-Anzeige</p><h1>Anzeige aufgeben</h1><p>Alle Angaben bleiben in diesem Browser gespeichert.</p>
        <form onSubmit={handleSubmit(submit)}>
          <div className="form-grid"><label>Name<input {...register('name', { required: true })} /></label><label>Alter<input type="number" min="18" {...register('age', { required: true })} /></label><label>Ort<input {...register('city', { required: true })} /></label><label>Rubrik<select {...register('category')}><option>Escort</option><option>Studio</option><option>Massage</option><option>Club</option><option>Trans</option></select></label><label>Preis ab (Euro)<input type="number" {...register('price')} /></label><label>Erreichbar von – bis<input {...register('hours')} /></label></div>
          <label>Beschreibung<textarea rows="6" {...register('description', { required: true })} /></label>
          <label className="check-label"><input type="checkbox" required /> Ich bestätige, dass alle Inhalte fiktiv und für Erwachsene geeignet sind.</label>
          <button className="button button-orange" type="submit">Anzeige speichern</button>
        </form>
      </section>
    </div>
  )
}
