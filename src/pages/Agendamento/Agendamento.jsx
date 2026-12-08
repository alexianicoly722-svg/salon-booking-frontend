import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './Agendamento.css'
import Header from '../../components/Header/Header'
import { api } from '../../services/api'
import { todayISO, uniqueByName } from '../../utils/format'

const HORARIOS = [
  '09:00',
  '10:00',
  '11:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
]

function Agendamento() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Quando vem da tela de Serviços, o serviço já chega escolhido (?servico=ID).
  const [servico, setServico] = useState(searchParams.get('servico') || '')
  const [profissional, setProfissional] = useState('')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')

  const [profissionais, setProfissionais] = useState([])
  const [servicos, setServicos] = useState([])
  const [carregandoDados, setCarregandoDados] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosProfissionais, dadosServicos] = await Promise.all([
          api('/professionals', { auth: false }),
          api('/appointment-types', { auth: false }),
        ])

        setProfissionais(
          Array.isArray(dadosProfissionais) ? dadosProfissionais : []
        )
        setServicos(
          uniqueByName(Array.isArray(dadosServicos) ? dadosServicos : [])
        )
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
        setErro('Não foi possível carregar os serviços e profissionais.')
      } finally {
        setCarregandoDados(false)
      }
    }

    carregarDados()
  }, [])

  async function confirmarAgendamento() {
    setErro('')

    if (!servico || !profissional || !data || !horario) {
      setErro('Preencha todos os campos.')
      return
    }

    if (data < todayISO()) {
      setErro('Escolha uma data válida.')
      return
    }

    try {
      setSalvando(true)

      await api('/appointments', {
        method: 'POST',
        body: {
          dateTime: `${data}T${horario}:00`,
          professionalId: Number(profissional),
          appointmentTypeId: Number(servico),
        },
      })

      navigate('/agenda', {
        state: { aviso: 'Agendamento confirmado com sucesso!' },
      })
    } catch (error) {
      console.error('Erro ao salvar agendamento:', error)
      // Mostra o motivo real enviado pelo back-end (ex.: horário ocupado).
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="page-shell">
      <Header />

      <div className="agendamento-page">
        <div className="agendamento-container">
          <h1>Agendamento</h1>

          <p className="agendamento-subtitulo">
            Escolha o serviço, profissional, data e horário.
          </p>

          <div className="agendamento-form">
            <div className="campo">
              <label htmlFor="servico">Serviço</label>

              <select
                id="servico"
                value={servico}
                onChange={(e) => setServico(e.target.value)}
                disabled={carregandoDados}
              >
                <option value="">Selecione um serviço</option>

                {servicos.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="campo">
              <label htmlFor="profissional">Profissional</label>

              <select
                id="profissional"
                value={profissional}
                onChange={(e) => setProfissional(e.target.value)}
                disabled={carregandoDados}
              >
                <option value="">Selecione um profissional</option>

                {profissionais.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="campo">
              <label htmlFor="data">Data</label>

              <input
                id="data"
                type="date"
                min={todayISO()}
                value={data}
                onChange={(e) => setData(e.target.value)}
              />
            </div>

            <div className="campo">
              <label htmlFor="horario">Horário</label>

              <select
                id="horario"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
              >
                <option value="">Selecione um horário</option>

                {HORARIOS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {erro && <p className="form-error">{erro}</p>}

            <button
              className="btn-agendar"
              onClick={confirmarAgendamento}
              disabled={salvando || carregandoDados}
            >
              {salvando ? 'Salvando...' : 'Confirmar agendamento'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Agendamento
