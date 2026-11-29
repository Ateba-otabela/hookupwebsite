import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import Marketplace from './pages/Marketplace.jsx'
import ListingDetail from './pages/ListingDetail.jsx'
import AccountPage from './pages/AccountPage.jsx'
import SubmitAd from './pages/SubmitAd.jsx'
import Dashboard from './pages/Dashboard.jsx'
import InfoPage from './pages/InfoPage.jsx'
import { SiteProvider } from './context/SiteContext.jsx'

export default function App() {
  return (
    <SiteProvider>
      <SiteLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anzeigen" element={<Marketplace />} />
          <Route path="/suche" element={<Marketplace />} />
          <Route path="/anzeigen/:id" element={<ListingDetail />} />
          <Route path="/registrieren" element={<AccountPage mode="register" />} />
          <Route path="/anmelden" element={<AccountPage mode="login" />} />
          <Route path="/passwort-vergessen" element={<AccountPage mode="recover" />} />
          <Route path="/anzeige-aufgeben" element={<SubmitAd />} />
          <Route path="/konto/*" element={<Dashboard />} />
          <Route path="/orte" element={<InfoPage page="locations" />} />
          <Route path="/kontakt" element={<InfoPage page="contact" />} />
          <Route path="/hilfe" element={<InfoPage page="help" />} />
          <Route path="/datenschutz" element={<InfoPage page="privacy" />} />
          <Route path="/impressum" element={<InfoPage page="legal" />} />
          <Route path="/news" element={<InfoPage page="news" />} />
          <Route path="*" element={<InfoPage page="not-found" />} />
        </Routes>
      </SiteLayout>
    </SiteProvider>
  )
}