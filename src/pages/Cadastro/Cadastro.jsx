import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'
import './Cadastro.css'

function Cadastro() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const { register } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')

    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.')
      return
    }

    try {
      setCarregando(true)

      // Cria a conta e já deixa a pessoa logada.
      await register(nome, email, senha)

      navigate('/agenda', { replace: true })
    } catch (error) {
      setErro(error.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="cadastro-page">
      <div className="cadastro-card">
        <div className="cadastro-header">
          <h1>Atelier</h1>
          <span>BEAUTY & CARE</span>

          <h2>Criar conta</h2>
          <p>Cadastre-se para começar a usar sua agenda.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            label="Nome"
            name="nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            placeholder="Seu nome"
            required
          />

          <Input
            label="E-mail"
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="seu@email.com"
            required
          />

          <Input
            label="Senha"
            type="password"
            name="senha"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Sua senha"
            required
          />

          <Input
            label="Confirmar senha"
            type="password"
            name="confirmarSenha"
            value={confirmarSenha}
            onChange={(event) => setConfirmarSenha(event.target.value)}
            placeholder="Digite a senha novamente"
            required
          />

          {erro && <p className="form-error">{erro}</p>}

          <Button type="submit" disabled={carregando}>
            {carregando ? 'Criando conta...' : 'Criar conta'}
          </Button>
        </form>

        <p className="cadastro-login">
          Já possui uma conta?{' '}
          <Link to="/login">Entrar</Link>
        </p>
      </div>
    </main>
  )
}

export default Cadastro