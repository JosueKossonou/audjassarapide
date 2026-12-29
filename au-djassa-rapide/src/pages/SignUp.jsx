import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { digits } from '../lib/helpers'

export default function SignUp() {
  const { signUp } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', identifier: '', whatsapp: '', call_number: '', password: '' })
  const [error, setError] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function onSubmit(e) {
    e.preventDefault()
    const id = form.identifier.trim()
    const idOk = id.includes('@') ? /^\S+@\S+\.\S+$/.test(id) : digits(id).length === 10
    if (!idOk) return setError('Saisissez un email valide ou un numéro à 10 chiffres.')
    if (digits(form.whatsapp).length !== 10) return setError('Le numéro WhatsApp doit avoir 10 chiffres.')
    if (form.call_number && digits(form.call_number).length !== 10)
      return setError('Le numéro d’appel doit avoir 10 chiffres.')

    const { error } = signUp({ ...form, name: form.name.trim() })
    if (error) return setError(error)
    navigate('/compte')
  }

  return (
    <main className='auth'>
      <h1>Créer mon compte</h1>
      <form onSubmit={onSubmit}>
        <label>Prénom ou nom de boutique
          <input value={form.name} onChange={set('name')} autoComplete='name' required />
        </label>
        <label>Email ou numéro de téléphone
          <small>Vous l’utiliserez pour vous connecter.</small>
          <input value={form.identifier} onChange={set('identifier')} autoComplete='username' required />
        </label>
        <label>Numéro WhatsApp
          <small>Les acheteurs vous écriront ici.</small>
          <input type='tel' value={form.whatsapp} onChange={set('whatsapp')} placeholder='07 00 00 00 00' required />
        </label>
        <label>Numéro d’appel (facultatif)
          <small>Affiché pour les appels, si vous le souhaitez.</small>
          <input type='tel' value={form.call_number} onChange={set('call_number')} placeholder='05 00 00 00 00' />
        </label>
        <label>Mot de passe
          <small>6 caractères minimum.</small>
          <input type='password' minLength={6} value={form.password} onChange={set('password')} autoComplete='new-password' required />
        </label>
        {error && <p className='error'>{error}</p>}
        <button className='btn'>Créer mon compte</button>
      </form>
      <p>Déjà un compte ? <Link to='/connexion'>Se connecter</Link></p>
    </main>
  )
}
