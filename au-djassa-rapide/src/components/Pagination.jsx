export default function Pagination({ page, pages, onChange }) {
  if (pages < 2) return null
  const numbers = Array.from({ length: pages }, (_, i) => i + 1)
  return (
    <nav className='pager' aria-label='Pages'>
      <button className='chip' disabled={page === 1} onClick={() => onChange(page - 1)}>Précédent</button>
      {numbers.map((n) => (
        <button key={n} className='chip' aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button className='chip' disabled={page === pages} onClick={() => onChange(page + 1)}>Suivant</button>
    </nav>
  )
}
