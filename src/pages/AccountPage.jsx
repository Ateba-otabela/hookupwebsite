import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useSite } from '../context/SiteContext.jsx'

export default function AccountPage({ mode }) {
  const { register, handleSubmit } = useForm()
  const { signIn } = useSite()
  const navigate = useNavigate()
  const recover = mode === 'recover'
  const registerMode = mode === 'register'
  const submit = (data) => {
    if (!recover) signIn(data.email)
    navigate(recover ? '/anmelden' : '/konto')
  }
  return (
    <div className="account-page shell">
      <section className="account-card">
        <p className="eyebrow">Nachtkarte Konto</p>
        <h1>{recover ? 'Passwort zurücksetzen' : registerMode ? 'Kostenlos registrieren' : 'Willkommen zurück'}</h1>
        <p>{recover ? 'Gib deine E-Mail-Adresse ein. Dies ist eine lokale Demo.' : 'Verwalte deine Merkliste und fiktiven Anzeigen.'}</p>
        <form onSubmit={handleSubmit(submit)}>
          {registerMode && <label>Dein Name<input {...register('name', { required: true })} placeholder="Vorname" /></label>}
          <label>E-Mail-Adresse<input type="email" {...register('email', { required: true })} placeholder="name@beispiel.de" /></label>
          {!recover && <label>Passwort<input type="password" {...register('password', { required: true })} placeholder="••••••••" /></label>}
          <button className="button button-orange full-button" type="submit">{recover ? 'Link senden' : registerMode ? 'Konto erstellen' : 'Anmelden'}</button>
        </form>
        {!recover && <div className="account-links">{registerMode ? <span>Bereits registriert? <Link to="/anmelden">Anmelden</Link></span> : <><Link to="/registrieren">Kostenlos registrieren</Link><Link to="/passwort-vergessen">Passwort vergessen?</Link></>}</div>}
      </section>
    </div>
  )
}
