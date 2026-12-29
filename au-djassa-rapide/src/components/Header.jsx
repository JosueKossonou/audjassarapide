import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

export default function Header() {
  const { user, signOut } = useStore()
  const navigate = useNavigate()

  function logout() {
    signOut()
    navigate('/')
  }

  return (
    <header className='top'>
      <Link to='/' className='logo'>Au djassa <b>rapide</b></Link>
      <nav>
        <Link to='/publier' className='btn alt'>Publier</Link>
        {user ? (
          <>
            <Link to='/compte' className='btn ghost'>Mon compte</Link>
            <button className='btn ghost' onClick={logout}>Déconnexion</button>
          </>
        ) : (
          <>
            <Link to='/connexion' className='btn ghost'>Se connecter</Link>
            <Link to='/inscription' className='btn'>Créer un compte</Link>
          </>
        )}
      </nav>
    </header>
  )
}
