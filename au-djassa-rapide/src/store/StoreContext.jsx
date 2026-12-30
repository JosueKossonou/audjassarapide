// Stockage provisoire dans le navigateur (localStorage), en attendant le back-end.
// En partie B, seul ce fichier sera remplacé par Supabase.
import { createContext, useContext, useEffect, useState } from 'react'
import { ads as seed } from '../data/ads'
import { digits } from '../lib/helpers'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const keyOf = (id) => { const v = id.trim(); return v.includes('@') ? v.toLowerCase() : digits(v) }
const seedAds = seed.map((a) => ({ photos: [], callNumber: '', ownerId: 'exemple', sold: false, ...a }))

export function StoreProvider({ children }) {
  const [accounts, setAccounts] = useState(() => load('djassa_accounts', {}))
  const [userId, setUserId] = useState(() => load('djassa_user', null))
  const [ads, setAds] = useState(() => load('djassa_ads', seedAds))
  const [storageError, setStorageError] = useState('')

  useEffect(() => { localStorage.setItem('djassa_accounts', JSON.stringify(accounts)) }, [accounts])
  useEffect(() => { localStorage.setItem('djassa_user', JSON.stringify(userId)) }, [userId])
  useEffect(() => {
    try { localStorage.setItem('djassa_ads', JSON.stringify(ads)); setStorageError('') }
    catch { setStorageError('Espace de stockage du navigateur plein : retirez des photos ou supprimez des annonces.') }
  }, [ads])

  const user = userId ? accounts[userId] || null : null

  function signUp({ name, identifier, whatsapp, call_number, password }) {
    const id = keyOf(identifier)
    if (accounts[id]) return { error: 'Cet identifiant a déjà un compte. Connectez-vous.' }
    setAccounts({ ...accounts, [id]: { id, name, identifier: identifier.trim(), whatsapp: digits(whatsapp), call_number: digits(call_number), password } })
    setUserId(id)
    return {}
  }

  function signIn(identifier, password) {
    const account = accounts[keyOf(identifier)]
    if (!account || account.password !== password) return { error: 'Identifiant ou mot de passe incorrect.' }
    setUserId(account.id)
    return {}
  }

  const signOut = () => setUserId(null)

  function addAd(data) {
    const id = Math.max(0, ...ads.map((a) => a.id)) + 1
    setAds([{ ...data, id, seller: user.name, ownerId: user.id, whatsapp: user.whatsapp, sold: false, createdAt: Date.now() }, ...ads])
    return id
  }
  // Modifier garde la date de publication : l’annonce garde sa place dans la liste.
  const updateAd = (id, data) => setAds(ads.map((a) => (a.id === id ? { ...a, ...data } : a)))
  const setSold = (id, sold) => setAds(ads.map((a) => (a.id === id ? { ...a, sold } : a)))
  const removeAd = (id) => setAds(ads.filter((a) => a.id !== id))

  return (
    <Ctx.Provider value={{ user, ads, storageError, signUp, signIn, signOut, addAd, updateAd, setSold, removeAd }}>
      {children}
    </Ctx.Provider>
  )
}
