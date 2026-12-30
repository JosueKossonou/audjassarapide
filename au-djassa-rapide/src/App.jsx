import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import RequireAuth from './components/RequireAuth'
import Home from './pages/Home'
import AdDetail from './pages/AdDetail'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Account from './pages/Account'
import AdForm from './pages/AdForm'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/annonce/:id' element={<AdDetail />} />
        <Route path='/connexion' element={<SignIn />} />
        <Route path='/inscription' element={<SignUp />} />
        <Route element={<RequireAuth />}>
          <Route path='/compte' element={<Account />} />
          <Route path='/publier' element={<AdForm />} />
          <Route path='/modifier/:id' element={<AdForm />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}
