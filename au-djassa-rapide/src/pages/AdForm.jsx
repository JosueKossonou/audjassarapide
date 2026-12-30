import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { shrinkImage } from '../lib/helpers'

const MAX_PHOTOS = 8
const empty = { title: '', brand: '', storage: '128 Go', condition: '', price: '', location: '', description: '', showCall: false }

export default function AdForm() {
  const { id } = useParams()
  const { user, ads, addAd, updateAd, storageError } = useStore()
  const navigate = useNavigate()

  // Sur /modifier/:id, on ne retrouve que les annonces du vendeur connecté.
  const editing = id ? ads.find((a) => a.id === Number(id) && a.ownerId === user.id) : null

  const [form, setForm] = useState(() => (editing ? { ...editing, showCall: !!editing.callNumber } : empty))
  const [photos, setPhotos] = useState(editing ? editing.photos || [] : [])
  const [error, setError] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  if (id && !editing) return <Navigate to='/compte' replace />

  async function onPhotos(e) {
    const files = Array.from(e.target.files)
    e.target.value = ''
    setError('')
    const next = [...photos]
    for (const file of files) {
      if (next.length >= MAX_PHOTOS) {
        setError('8 photos maximum. Les photos en trop n’ont pas été ajoutées.')
        break
      }
      next.push(await shrinkImage(file))
    }
    setPhotos(next)
  }

  function onSubmit(e) {
    e.preventDefault()
    if (!photos.length) return setError('Ajoutez au moins une photo.')
    const data = {
      title: form.title.trim(),
      brand: form.brand,
      storage: form.storage,
      condition: form.condition,
      price: Number(form.price),
      location: form.location.trim(),
      description: form.description.trim(),
      photos,
      callNumber: form.showCall ? user.call_number : '',
    }
    if (editing) updateAd(editing.id, data)
    else addAd(data)
    navigate(editing ? '/compte' : '/')
  }

  return (
    <main className='auth'>
      <h1>{editing ? 'Modifier l’annonce' : 'Publier une annonce'}</h1>
      <form onSubmit={onSubmit}>
        <label>Photos
          <small>De 1 à 8 photos. La première est la photo principale.</small>
          <input type='file' accept='image/*' multiple onChange={onPhotos} />
        </label>
        {photos.length > 0 && (
          <div className='previews'>
            {photos.map((p, i) => (
              <span key={i}>
                <img src={p} alt={'Photo ' + (i + 1)} />
                <button type='button' aria-label='Retirer la photo' onClick={() => setPhotos(photos.filter((_, j) => j !== i))}>×</button>
              </span>
            ))}
            <p className='meta'>{photos.length} / {MAX_PHOTOS} photos</p>
          </div>
        )}

        <label>Nom du téléphone
          <input value={form.title} onChange={set('title')} placeholder='Ex. Galaxy A54' required />
        </label>
        <div className='two'>
          <label>Marque
            <select value={form.brand} onChange={set('brand')} required>
              <option value=''>Choisir</option>
              {['Samsung', 'iPhone', 'Tecno', 'Infinix', 'Autre'].map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label>Stockage
            <select value={form.storage} onChange={set('storage')}>
              {['32 Go', '64 Go', '128 Go', '256 Go', '512 Go', '1 To'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
        <div className='two'>
          <label>État
            <select value={form.condition} onChange={set('condition')} required>
              <option value=''>Choisir</option>
              {['Neuf', 'Comme neuf', 'Occasion'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Prix (FCFA)
            <input type='number' min='1000' step='500' value={form.price} onChange={set('price')} required />
          </label>
        </div>
        <label>Lieu (quartier, ville)
          <input value={form.location} onChange={set('location')} placeholder='Ex. Commerce, Bouaké' required />
        </label>
        <label>Description
          <textarea rows='4' minLength={15} value={form.description} onChange={set('description')}
            placeholder='Batterie, accessoires, défauts éventuels, raison de la vente…' required />
        </label>

        <p className='meta'>Les acheteurs vous écriront sur WhatsApp au {user.whatsapp}.</p>
        {user.call_number && (
          <label className='check'>
            <input type='checkbox' checked={form.showCall} onChange={set('showCall')} />
            Afficher aussi mon numéro d’appel ({user.call_number})
          </label>
        )}

        {(error || storageError) && <p className='error'>{error || storageError}</p>}
        <button className='btn alt'>{editing ? 'Enregistrer' : 'Publier'}</button>
      </form>
    </main>
  )
}
