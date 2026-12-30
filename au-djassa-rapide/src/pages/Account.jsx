import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { formatPrice, timeAgo } from '../lib/helpers'

export default function Account() {
  const { user, ads, setSold, removeAd } = useStore()
  const [params, setParams] = useSearchParams()
  const [sure, setSure] = useState(null) // annonce en attente de confirmation de suppression
  const tab = params.get('onglet') === 'vendues' ? 'vendues' : 'publiees'

  const mine = ads.filter((a) => a.ownerId === user.id).sort((a, b) => b.createdAt - a.createdAt)
  const published = mine.filter((a) => !a.sold)
  const sold = mine.filter((a) => a.sold)
  const list = tab === 'publiees' ? published : sold

  return (
    <main>
      <h1>{user.name}</h1>
      <p className='meta'>WhatsApp {user.whatsapp}{user.call_number ? ' · Appel ' + user.call_number : ''}</p>

      <div className='chips'>
        <button className='chip' aria-pressed={tab === 'publiees'} onClick={() => setParams({})}>Publiées ({published.length})</button>
        <button className='chip' aria-pressed={tab === 'vendues'} onClick={() => setParams({ onglet: 'vendues' })}>Vendues ({sold.length})</button>
        <Link to='/publier' className='btn alt sm push'>Publier une annonce</Link>
      </div>

      {list.length === 0 && (
        <p className='empty'>
          {tab === 'publiees' ? 'Aucune annonce publiée. Publiez votre premier téléphone.' : 'Aucun téléphone vendu pour le moment.'}
        </p>
      )}

      {list.map((a) => (
        <div className='row' key={a.id}>
          <Link to={'/annonce/' + a.id} className='thumb'>
            {a.photos?.[0] ? <img src={a.photos[0]} alt='' /> : '📱'}
          </Link>
          <div>
            <b>{a.title} · {a.storage}</b>
            <p className='meta'>{formatPrice(a.price)} · {timeAgo(a.createdAt)}</p>
          </div>
          <div className='row-actions'>
            {a.sold ? (
              <button className='btn ghost sm' onClick={() => setSold(a.id, false)}>Remettre en vente</button>
            ) : (
              <>
                <button className='btn sm' onClick={() => setSold(a.id, true)}>Marquer vendu</button>
                <Link to={'/modifier/' + a.id} className='btn ghost sm'>Modifier</Link>
              </>
            )}
            <button className='btn ghost sm' onClick={() => (sure === a.id ? removeAd(a.id) : setSure(a.id))}>
              {sure === a.id ? 'Confirmer ?' : 'Supprimer'}
            </button>
          </div>
        </div>
      ))}
    </main>
  )
}
