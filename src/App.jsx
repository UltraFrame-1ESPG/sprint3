import { useState } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'

const App = () => {
    const [logado, setLogado] = useState(
        localStorage.getItem('logado') === 'true'
    )

    const fazerLogout = () => {
        localStorage.removeItem('logado')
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
