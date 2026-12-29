import { useState } from 'react'

export default function SearchBar({ params, setParam, reset }) {
  const [open, setOpen] = useState(false)
  const g = (k) => params.get(k) || ''

  return (
    <div className='search'>
      <div className='search-row'>
        <input type='search' value={g('q')} onChange={(e) => setParam('q', e.target.value)}
          placeholder='Rechercher un téléphone (ex. iPhone 12)' aria-label='Rechercher un téléphone' />
        <button type='button' className='btn ghost' aria-expanded={open} onClick={() => setOpen(!open)}>Filtres</button>
      </div>

      {open && (
        <div className='filters'>
          <label>Stockage
            <select value={g('stockage')} onChange={(e) => setParam('stockage', e.target.value)}>
              <option value=''>Tous</option>
              {['32 Go', '64 Go', '128 Go', '256 Go', '512 Go', '1 To'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>État
            <select value={g('etat')} onChange={(e) => setParam('etat', e.target.value)}>
              <option value=''>Tous</option>
              {['Neuf', 'Comme neuf', 'Occasion'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Prix min (FCFA)
            <input type='number' min='0' step='5000' value={g('min')} onChange={(e) => setParam('min', e.target.value)} />
          </label>
          <label>Prix max (FCFA)
            <input type='number' min='0' step='5000' value={g('max')} onChange={(e) => setParam('max', e.target.value)} />
          </label>
          <label>Lieu
            <input value={g('lieu')} onChange={(e) => setParam('lieu', e.target.value)} placeholder='Ex. Bouaké' />
          </label>
          <button type='button' className='btn ghost' onClick={reset}>Réinitialiser</button>
        </div>
      )}
    </div>
  )
}
