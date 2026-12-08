import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Servicos.css'
import Header from '../../components/Header/Header'
import { api } from '../../services/api'
import { formatPrice, uniqueByName } from '../../utils/format'

function Servicos() {
  const navigate = useNavigate()

  const [servicos, setServicos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarServicos() {
      try {
        const dados = await api('/appointment-types', { auth: false })

        setServicos(uniqueByName(Array.isArray(dados) ? dados : []))
      } catch (error) {
        console.error(error)
        setErro('Não foi possível carregar os serviços.')
      } finally {
        setCarregando(false)
      }
    }

    carregarServicos()
  }, [])

  function renderConteudo() {
    if (carregando) {
      return <p className="servicos-aviso">Carregando serviços...</p>
    }

    if (erro) {
      return <p className="servicos-aviso">{erro}</p>
    }

    if (servicos.length === 0) {
      return (
        <p className="servicos-aviso">
          Nenhum serviço disponível no momento.
        </p>
      )
    }

    return (
      <section className="servicos-grid">
        {servicos.map((servico) => (
          <article className="servico-card" key={servico.id}>
            <div className="servico-info">
              <h3>{servico.name}</h3>

              <p>
                {servico.description ||
                  `Duração aproximada de ${servico.durationMinutes} minutos.`}
              </p>
            </div>

            <div className="servico-footer">
              <span>{formatPrice(servico.price)}</span>

              <button
                onClick={() => navigate(`/agendamento?servico=${servico.id}`)}
              >
                Agendar
              </button>
            </div>
          </article>
        ))}
      </section>
    )
  }

  return (
    <div className="servicos-page">
      <Header />

      <main className="servicos-content">
        <section className="servicos-header">
          <span className="servicos-label">NOSSOS SERVIÇOS</span>

          <h2>Cuide de você</h2>

          <p>
            Escolha o serviço que combina com seu momento
            e reserve seu horário.
          </p>
        </section>

        {renderConteudo()}
      </main>

      <footer className="servicos-footer">
        <p>Atelier Beauty & Care</p>
      </footer>
    </div>
  )
}

export default Servicos
