import { useSearchParams } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { norm } from '../lib/helpers'
import AdCard from '../components/AdCard'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'

const PAGE_SIZE = 8

export default function Home() {
  const { ads } = useStore()
  const [params, setParams] = useSearchParams()
  const g = (k) => params.get(k) || ''

  function setParam(key, value) {
    setParams((old) => {
      const next = new URLSearchParams(old)
      if (value) next.set(key, value)
      else next.delete(key)
      if (key !== 'page') next.delete('page')
      return next
    }, { replace: true })
  }

  const words = norm(g('q')).split(/\s+/).filter(Boolean)
  const lieu = norm(g('lieu').trim())

  const list = ads
    .filter((a) => {
      if (a.sold) return false
      if (g('marque') && a.brand !== g('marque')) return false
      if (g('stockage') && a.storage !== g('stockage')) return false
      if (g('etat') && a.condition !== g('etat')) return false
      if (g('min') && a.price < Number(g('min'))) return false
      if (g('max') && a.price > Number(g('max'))) return false
      if (lieu && !norm(a.location).includes(lieu)) return false
      const text = norm([a.title, a.brand, a.storage, a.condition, a.location].join(' '))
      return words.every((w) => text.includes(w))
    })
    .sort((a, b) => b.createdAt - a.createdAt)

  const brands = ['Tous', ...new Set(ads.filter((a) => !a.sold).map((a) => a.brand))]
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const page = Math.min(Math.max(1, Number(g('page')) || 1), pages)
  const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const filtering = [...params.keys()].some((k) => k !== 'page')

  return (
    <main>
      <section className='hero'>
        <h1>Le bon téléphone, au bon prix.</h1>
        <p>Achetez et vendez des téléphones entre particuliers, en FCFA, près de chez vous.</p>
      </section>

      <SearchBar params={params} setParam={setParam} reset={() => setParams({}, { replace: true })} />

      <div className='chips' role='group' aria-label='Filtrer par marque'>
        {brands.map((b) => (
          <button key={b} className='chip' aria-pressed={(g('marque') || 'Tous') === b}
            onClick={() => setParam('marque', b === 'Tous' ? '' : b)}>{b}</button>
        ))}
      </div>

      {filtering && <p className='meta'>{list.length} annonce{list.length > 1 ? 's' : ''} trouvée{list.length > 1 ? 's' : ''}</p>}

      {shown.length ? (
        <div className='grid'>{shown.map((ad) => <AdCard key={ad.id} ad={ad} />)}</div>
      ) : (
        <p className='empty'>Aucun téléphone ne correspond. Essayez d’autres mots ou réinitialisez les filtres.</p>
      )}

      <Pagination page={page} pages={pages}
        onChange={(n) => { setParam('page', n === 1 ? '' : String(n)); window.scrollTo({ top: 0 }) }} />
    </main>
  )
}
