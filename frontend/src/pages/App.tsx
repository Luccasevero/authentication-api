import { useState } from "react"
import Login from "./Login"
import Cadastro from "./Cadastro"
import Perfil from "./Perfil"

function App() {

  const [tela, setTela] = useState<'login' | 'cadastro' | 'perfil'>(localStorage.getItem('token') ? 'perfil' : 'login')
  const [aviso, setAviso] = useState('')

  function sair() {
    localStorage.removeItem('token')
    setAviso('')
    setTela('login')
  }

  function expirar() {
    localStorage.removeItem('token')
    setAviso('Sessão expirada. Faça o login novamente.')
    setTela('login')
  }

  return (
    <div className="container">
      {tela !== 'perfil' ? (
        <>
          {tela !== 'login' && <button type="button" onClick={() => setTela('login')}>Ir para Login</button>}

          {tela !== 'cadastro' && <button type="button" onClick={() => setTela('cadastro')}>Ir para Cadastro</button>}
        </>
      ) : (
        <button type="button" onClick={() => sair()} >Sair</button>
      )}


      {tela === 'login' && <Login aoLogar={() => setTela('perfil')} aviso={aviso} />}
      {tela === 'cadastro' && <Cadastro />}
      {tela === 'perfil' && <Perfil aoExpirar={expirar} />}

    </div>
  )
}

export default App