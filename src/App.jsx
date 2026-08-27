import { useState } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'

const App = () => {
    const [logado, setLogado] = useState(false)

    const fazerLogout = () => {
        document.body.classList.remove('mostrar-site')
        setLogado(false)
    }

    return (
        <>
          {logado ? (
              <Home onLogout={fazerLogout} />
          ) : (
              <Login onLogin={() => setLogado(true)} />
          )}
        </>
    )
}

export default App
