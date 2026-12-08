import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Inicio.css'
import Header from '../../components/Header/Header'
import { useAuth } from '../../context/useAuth'
import { api } from '../../services/api'
import { formatDateTime, getAppointmentStatus } from '../../utils/format'

function Inicio() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [proximos, setProximos] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!user) return

    let ativo = true

    async function carregarProximos() {
      try {
        setCarregando(true)
        setErro('')

        const dados = await api('/appointments/me')
        const lista = Array.isArray(dados) ? dados : []

        const futuros = lista
          .filter((item) => getAppointmentStatus(item) === 'Agendado')
          .slice(0, 3)

        if (ativo) setProximos(futuros)
      } catch (error) {
        console.error(error)
        if (ativo) setErro('Não foi possível carregar seus horários.')
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregarProximos()

    return () => {
      ativo = false
    }
  }, [user])

  function renderAgenda() {
    if (!user) {
      return (
        <div className="empty-state">
          <p>Entre na sua conta para ver seus horários.</p>

          <button
            className="secondary-button"
            onClick={() => navigate('/login')}
          >
            Entrar
          </button>
        </div>
      )
    }

    if (carregando) {
      return (
        <div className="empty-state">
          <p>Carregando seus horários...</p>
        </div>
      )
    }

    if (erro) {
      return (
        <div className="empty-state">
          <p>{erro}</p>
        </div>
      )
    }

    if (proximos.length === 0) {
      return (
        <div className="empty-state">
          <p>Você ainda não possui agendamentos.</p>

          <button
            className="secondary-button"
            onClick={() => navigate('/agendamento')}
          >
            Encontrar um horário
          </button>
        </div>
      )
    }

    return (
      <>
        <ul className="next-list">
          {proximos.map((item) => {
            const { data, horario } = formatDateTime(item.dateTime)

            return (
              <li className="next-item" key={item.id}>
                <div className="next-when">
                  <strong>{horario}</strong>
                  <span>{data}</span>
                </div>

                <div className="next-info">
                  <strong>{item.appointmentType?.name || 'Serviço'}</strong>
                  <span>com {item.professional?.name || 'profissional'}</span>
                </div>
              </li>
            )
          })}
        </ul>

        <Link to="/agenda" className="next-link">
          Ver toda a agenda
        </Link>
      </>
    )
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="welcome">
          <span className="welcome-label">SEU MOMENTO</span>

          <h2>
            Sua beleza,
            <br />
            seu momento.
          </h2>

          <p>
            Cuide de você com calma, conforto e aquele
            atendimento especial que você merece.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate('/agendamento')}
          >
            Agendar horário
          </button>
        </section>

        <section className="appointment-card">
          <div>
            <span className="section-label">MINHA AGENDA</span>
            <h3>Seus próximos horários</h3>
          </div>

          {renderAgenda()}
        </section>
      </main>

      <footer className="footer">
        <p>Atelier Beauty & Care</p>
      </footer>
    </div>
  )
}

export default Inicio
