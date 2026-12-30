import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { formatPrice, timeAgo, whatsappLink, callLink } from '../lib/helpers'

export default function AdDetail() {
  const { id } = useParams()
  const { ads, user } = useStore()
  const [current, setCurrent] = useState(0)
  const ad = ads.find((a) => a.id === Number(id))

  if (!ad) return <main><h1>Annonce introuvable</h1><Link to='/'>Retour à l’accueil</Link></main>

  const photos = ad.photos || []
  const isOwner = user && user.id === ad.ownerId

  return (
    <main>
      <p className='back'>
        <Link to='/'>← Toutes les annonces</Link>
        {isOwner && <Link to={'/modifier/' + ad.id} className='btn ghost sm'>Modifier mon annonce</Link>}
      </p>

      <div className='detail'>
        <div>
          <div className='photo big'>
            {photos.length ? <img src={photos[current]} alt={ad.title} /> : <span aria-hidden='true'>📱</span>}
          </div>
          {photos.length > 1 && (
            <div className='thumbs'>
              {photos.map((p, i) => (
                <button key={i} onClick={() => setCurrent(i)} aria-label={'Photo ' + (i + 1)} aria-current={i === current}>
                  <img src={p} alt='' />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1>{ad.title} · {ad.storage}</h1>
          <p className='detail-price'>{formatPrice(ad.price)}</p>
          <p className='meta'>{ad.brand} · {ad.condition} · {ad.location}</p>
          <p className='time'>Publiée {timeAgo(ad.createdAt).toLowerCase()} par {ad.seller}</p>
          <p className='desc'>{ad.description}</p>

          {ad.sold ? (
            <p className='sold'>Vendu</p>
          ) : (
            <>
              <div className='actions'>
                <a className='btn' href={whatsappLink(ad.whatsapp, ad.title)} target='_blank' rel='noreferrer'>Écrire sur WhatsApp</a>
                <a className='btn ghost' href={callLink(ad.callNumber || ad.whatsapp)}>Appeler</a>
              </div>
              <p className='note'>Le paiement se fait directement entre vous et le vendeur, en main propre. Vérifiez le téléphone avant de payer.</p>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
