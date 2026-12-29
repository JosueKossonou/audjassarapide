import { Link } from 'react-router-dom'
import { formatPrice, timeAgo } from '../lib/helpers'

export default function AdCard({ ad }) {
  return (
    <Link to={'/annonce/' + ad.id} className='card'>
      <div className='photo'>
        {ad.photos?.[0] ? <img src={ad.photos[0]} alt={ad.title} /> : <span aria-hidden='true'>📱</span>}
        <span className='price'>{formatPrice(ad.price)}</span>
      </div>
      <div className='card-body'>
        <h2>{ad.title} <small>{ad.storage}</small></h2>
        <p className='meta'>{ad.condition} · {ad.location}</p>
        <p className='time'>{timeAgo(ad.createdAt)}</p>
      </div>
    </Link>
  )
}
