import { useState } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'

const App = () => {
  const [logado, setLogado] = useState(false)
  return (
    <>
      {logado ? (
        <Home />
      ) : (
        <Login onLogin={() => setLogado(true)} />
      )}
    </>
  )
}

export default App
