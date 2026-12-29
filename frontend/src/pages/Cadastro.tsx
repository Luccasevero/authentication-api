import { useState } from "react"
import { API_URL } from "./api"

function Cadastro() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensagem, setMensagem] = useState('')

  function limparFormulario() {
    setEmail('')
    setPassword('')
  }

  async function cadastrar() {
    try {
      const resposta = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const dados = await resposta.json()

      if (resposta.ok) {
        setMensagem(dados.message)
        console.log(resposta.status, dados)
        limparFormulario()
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
        <h1>Cadastro de Usuário</h1>
        <input name="email" type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input name="password" type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="button" onClick={cadastrar}>Cadastrar</button>
      </form>

      <p>{mensagem}</p>

    </div>
  )
}

export default Cadastro