import { useEffect, useState } from 'react'
import './Perfil.css'
import Header from '../../components/Header/Header'
import { useAuth } from '../../context/useAuth'
import { api } from '../../services/api'

function Perfil() {
  const { updateUser } = useAuth()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const dados = await api('/users/me')

        setNome(dados.name || '')
        setEmail(dados.email || '')
        setTelefone(dados.phone || '')
      } catch (error) {
        console.error(error)
        setErro('Não foi possível carregar seus dados.')
      } finally {
        setCarregando(false)
      }
    }

    carregarPerfil()
  }, [])

  async function salvarPerfil() {
    setErro('')
    setSucesso('')

    if (!nome.trim()) {
      setErro('Informe seu nome.')
      return
    }

    try {
      setSalvando(true)

      const atualizado = await api('/users/me', {
        method: 'PUT',
        body: { name: nome, phone: telefone },
      })

      // Atualiza o nome mostrado no cabeçalho.
      updateUser({ name: atualizado.name })

      setSucesso('Perfil atualizado com sucesso!')
    } catch (error) {
      console.error(error)
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="page-shell">
      <Header />

      <div className="perfil-page">
        <main className="perfil-container">
          <span className="perfil-label">MEU PERFIL</span>

          <h1>Seus dados</h1>

          <p className="perfil-subtitulo">
            Consulte e atualize seus dados pessoais.
          </p>

          <div className="perfil-form">
            <div className="campo">
              <label htmlFor="nome">Nome</label>

              <input
                id="nome"
                type="text"
                placeholder="Digite seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                disabled={carregando}
              />
            </div>

            <div className="campo">
              <label htmlFor="email">E-mail</label>

              <input
                id="email"
                type="email"
                value={email}
                disabled
              />
            </div>

            <div className="campo">
              <label htmlFor="telefone">Telefone</label>

              <input
                id="telefone"
                type="tel"
                placeholder="Digite seu telefone"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                disabled={carregando}
              />
            </div>

            {erro && <p className="form-error">{erro}</p>}
            {sucesso && <p className="form-success">{sucesso}</p>}

            <button
              className="btn-salvar"
              onClick={salvarPerfil}
              disabled={salvando || carregando}
            >
              {salvando ? 'Salvando...' : 'Salvar alterações'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Perfil
