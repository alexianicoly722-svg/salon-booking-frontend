import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Agenda.css'
import Header from '../../components/Header/Header'
import { api } from '../../services/api'
import {
  formatDateTime,
  formatPrice,
  getAppointmentStatus,
} from '../../utils/format'

function Agenda() {
  const navigate = useNavigate()
  const location = useLocation()

  const [agendamentos, setAgendamentos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [cancelando, setCancelando] = useState(null)

  // Mensagem de sucesso enviada pela tela de agendamento.
  const aviso = location.state?.aviso

  async function carregarAgendamentos() {
    try {
      setErro('')

      const dados = await api('/appointments/me')

      setAgendamentos(Array.isArray(dados) ? dados : [])
    } catch (error) {
      console.error(error)
      setErro('Não foi possível carregar seus agendamentos.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarAgendamentos()
  }, [])

  async function cancelarAgendamento(id) {
    const confirmar = window.confirm(
      'Deseja realmente cancelar este agendamento?'
    )

    if (!confirmar) return

    try {
      setCancelando(id)

      const atualizado = await api(`/appointments/${id}/cancel`, {
        method: 'PATCH',
      })

      setAgendamentos((lista) =>
        lista.map((item) => (item.id === id ? atualizado : item))
      )
    } catch (error) {
      console.error(error)
      window.alert(error.message || 'Não foi possível cancelar o agendamento.')
    } finally {
      setCancelando(null)
    }
  }

  function renderLista() {
    if (carregando) {
      return (
        <div className="agenda-empty">
          <p>Carregando seus agendamentos...</p>
        </div>
      )
    }

    if (erro) {
      return (
        <div className="agenda-empty">
          <h4>Ops!</h4>
          <p>{erro}</p>
        </div>
      )
    }

    if (agendamentos.length === 0) {
      return (
        <div className="agenda-empty">
          <div className="agenda-empty-icon">✦</div>

          <h4>Nenhum agendamento ainda</h4>

          <p>
            Quando você reservar um horário, ele vai aparecer aqui.
          </p>

          <button
            className="agenda-button"
            onClick={() => navigate('/agendamento')}
          >
            Agendar horário
          </button>
        </div>
      )
    }

    return (
      <div className="agendamentos-lista">
        {agendamentos.map((item) => {
          const { data, horario } = formatDateTime(item.dateTime)
          const situacao = getAppointmentStatus(item)
          const podeCancelar = situacao === 'Agendado'

          const detalhes = [
            item.professional?.name && `com ${item.professional.name}`,
            item.appointmentType?.durationMinutes &&
              `${item.appointmentType.durationMinutes} min`,
            item.appointmentType?.price != null &&
              formatPrice(item.appointmentType.price),
          ].filter(Boolean)

          return (
            <article
              key={item.id}
              className={`agendamento-item ${
                situacao === 'Agendado' ? '' : 'agendamento-item--inativo'
              }`}
            >
              <div className="agendamento-data">
                <span>{data}</span>
                <strong>{horario}</strong>
              </div>

              <div className="agendamento-info">
                <h4>{item.appointmentType?.name || 'Serviço'}</h4>
                <p>{detalhes.join(' · ')}</p>

                <span
                  className={`agendamento-status status-${situacao
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')}`}
                >
                  {situacao}
                </span>
              </div>

              {podeCancelar && (
                <button
                  className="btn-cancelar"
                  onClick={() => cancelarAgendamento(item.id)}
                  disabled={cancelando === item.id}
                >
                  {cancelando === item.id ? 'Cancelando...' : 'Cancelar'}
                </button>
              )}
            </article>
          )
        })}
      </div>
    )
  }

  return (
    <div className="agenda-page">
      <Header />

      <main className="agenda-content">
        <section className="agenda-header">
          <span className="agenda-label">MINHA AGENDA</span>

          <h2>Seus horários</h2>

          <p>
            Acompanhe seus atendimentos e, se precisar,
            cancele ou marque um novo horário.
          </p>
        </section>

        <section className="agenda-card">
          <div className="agenda-card-header">
            <div>
              <span className="section-label">AGENDAMENTOS</span>
              <h3>Seus atendimentos</h3>
            </div>

            <button
              className="agenda-button agenda-button--inline"
              onClick={() => navigate('/agendamento')}
            >
              Novo agendamento
            </button>
          </div>

          {aviso && <p className="form-success agenda-aviso">{aviso}</p>}

          {renderLista()}
        </section>
      </main>

      <footer className="agenda-footer">
        <p>Atelier Beauty & Care</p>
      </footer>
    </div>
  )
}

export default Agenda
