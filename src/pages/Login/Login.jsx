import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      setErro('')
      setCarregando(true)

      await login(email, senha)

      // Volta para a página que a pessoa tentou acessar (ou vai para a agenda).
      navigate(location.state?.from || '/agenda', { replace: true })
    } catch (error) {
      setErro(error.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>Atelier</h1>
          <span>BEAUTY & CARE</span>

          <h2>Entrar</h2>
          <p>Entre na sua conta para acessar sua agenda.</p>
        </div>

        <form onSubmit={handleSubmit}>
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

          {erro && <p className="form-error">{erro}</p>}

          <Button type="submit" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <p className="login-register">
          Ainda não tem uma conta?{' '}
          <Link to="/cadastro">Criar conta</Link>
        </p>
      </div>
    </main>
  )
}

export default Login