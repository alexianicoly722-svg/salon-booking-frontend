import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import './Header.css'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <h1>Atelier</h1>
        <span>BEAUTY & CARE</span>
      </Link>

      <nav className="navigation">
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/servicos">Serviços</NavLink>
        <NavLink to="/agenda">Minha agenda</NavLink>
        <NavLink to="/perfil">Perfil</NavLink>

        {user ? (
          <>
            <span className="nav-user">
              Olá, {user.name?.split(' ')[0]}
            </span>
            <button type="button" className="nav-logout" onClick={handleLogout}>
              Sair
            </button>
          </>
        ) : (
          <NavLink to="/login" className="nav-login">Entrar</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
