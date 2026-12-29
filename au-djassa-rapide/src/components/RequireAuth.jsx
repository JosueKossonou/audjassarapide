import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

export default function RequireAuth() {
  const { user } = useStore()
  return user ? <Outlet /> : <Navigate to='/connexion' replace />
}
