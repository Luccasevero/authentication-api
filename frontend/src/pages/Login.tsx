import { useState } from "react"
import { API_URL } from "./api";

function Login({ aoLogar, aviso }: { aoLogar: () => void; aviso: string }) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensagem, setMensagem] = useState('')

  function limparFormulario() {
    setEmail('')
    setPassword('')
  }

  async function entrar() {
    try {
      const resposta = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const dados = await resposta.json()

      if (resposta.ok) {
        setMensagem(dados.message)
        localStorage.setItem('token', dados.token)
        limparFormulario()
        aoLogar()
      } 
      else {
        setMensagem(dados.erro)
      }

    } catch (error) {
      console.log(error)
      setMensagem('Não foi possível conectar ao servidor.')
    }
  }

  return (
    <div className="container">

      <form>
        <h1>Login de Usuário</h1>
        <input name="email" type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input name="password" type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="button" onClick={entrar}>Entrar</button>
      </form>

      <p>{mensagem}</p>
      {aviso && <p>{aviso}</p>}

    </div>
  )
}

export default Login