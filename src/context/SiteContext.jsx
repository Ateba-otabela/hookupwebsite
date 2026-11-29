import { createContext, useContext, useState } from 'react'

const SiteContext = createContext(null)

function readStore(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

export function SiteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readStore('nachtkarte:favorites', []))
  const [user, setUser] = useState(() => readStore('nachtkarte:user', null))
  const [myListings, setMyListings] = useState(() => readStore('nachtkarte:listings', []))

  const toggleFavorite = (id) => setFavorites((current) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    localStorage.setItem('nachtkarte:favorites', JSON.stringify(next))
    return next
  })

  const signIn = (email) => {
    const next = { email, name: email.split('@')[0] || 'Gast' }
    localStorage.setItem('nachtkarte:user', JSON.stringify(next))
    setUser(next)
  }

  const signOut = () => {
    localStorage.removeItem('nachtkarte:user')
    setUser(null)
  }

  const addListing = (listing) => setMyListings((current) => {
    const next = [...current, { ...listing, id: `eigene-${Date.now()}`, userCreated: true }]
    localStorage.setItem('nachtkarte:listings', JSON.stringify(next))
    return next
  })

  const deleteListing = (id) => setMyListings((current) => {
    const next = current.filter((item) => item.id !== id)
    localStorage.setItem('nachtkarte:listings', JSON.stringify(next))
    return next
  })

  return <SiteContext.Provider value={{ favorites, toggleFavorite, user, signIn, signOut, myListings, addListing, deleteListing }}>{children}</SiteContext.Provider>
}

export function useSite() {
  return useContext(SiteContext)
}