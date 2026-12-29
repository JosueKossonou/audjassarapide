import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

export default function SignIn() {
  const { signIn } = useStore()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    const { error } = signIn(identifier, password)
    if (error) return setError(error)
    navigate('/compte')
  }

  return (
    <main className='auth'>
      <h1>Connexion</h1>
      <form onSubmit={onSubmit}>
        <label>Email ou numéro de téléphone
          <input value={identifier} onChange={(e) => setIdentifier(e.target.value)} autoComplete='username' required />
        </label>
        <label>Mot de passe
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} autoComplete='current-password' required />
        </label>
        {error && <p className='error'>{error}</p>}
        <button className='btn'>Se connecter</button>
      </form>
      <p>Pas encore de compte ? <Link to='/inscription'>Créer un compte</Link></p>
    </main>
  )
}
