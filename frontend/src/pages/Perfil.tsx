import { useState, useEffect } from "react"

import { API_URL } from "./api"

function Perfil({ aoExpirar }: { aoExpirar: () => void }) {
  const [mensagem, setMensagem] = useState('')
  const [email, setEmail] = useState('')

  async function atualizarPerfil() {
    const token = localStorage.getItem('token')

    if (!token) {
      setMensagem('Você não está logado.')
      return
    }

    try {
      const resposta = await fetch(`${API_URL}/perfil`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })

      const dados = await resposta.json()

      if (resposta.ok) {
        setMensagem(dados.message)
        setEmail(dados.email)
      }
      else if (resposta.status === 401) {
        aoExpirar()
      }
      else {
        setMensagem(dados.erro)
      }

    } catch (error) {
      console.log(error)
      setMensagem('Não foi possível conectar ao servidor.')
    }
  }

  useEffect(() => {
    atualizarPerfil()
  }, [])

  return (
    <div className="container">
      <h1>Área Logada</h1>
      <button type="button" onClick={atualizarPerfil}>Atualizar perfil</button>
      <p>{mensagem}</p>
      {email && <p>Olá, {email}</p>}
    </div>
  )
}

export default Perfil