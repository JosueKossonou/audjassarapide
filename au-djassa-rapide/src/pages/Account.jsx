import { useStore } from '../store/StoreContext'

// Page provisoire : elle sera remplacée à l’étape 6 par l’espace vendeur complet.
export default function Account() {
  const { user } = useStore()
  return (
    <main>
      <h1>{user.name}</h1>
      <p className='meta'>Identifiant : {user.identifier}</p>
      <p className='meta'>WhatsApp : {user.whatsapp}</p>
      <p className='meta'>Appel : {user.call_number || 'non renseigné'}</p>
    </main>
  )
}
