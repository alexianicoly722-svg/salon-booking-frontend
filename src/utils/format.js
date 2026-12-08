// "2026-10-20T14:00:00" -> { data: "20/10/2026", horario: "14:00" }
export function formatDateTime(dateTime) {
  if (!dateTime) {
    return { data: 'Data não informada', horario: '--:--' }
  }

  const [data, hora] = dateTime.split('T')
  const [ano, mes, dia] = data.split('-')

  return {
    data: `${dia}/${mes}/${ano}`,
    horario: hora ? hora.slice(0, 5) : '--:--',
  }
}

export function formatPrice(value) {
  if (value === null || value === undefined) return ''

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

// Data de hoje no formato do <input type="date"> (AAAA-MM-DD), no fuso local.
export function todayISO() {
  const hoje = new Date()
  const ano = hoje.getFullYear()
  const mes = String(hoje.getMonth() + 1).padStart(2, '0')
  const dia = String(hoje.getDate()).padStart(2, '0')

  return `${ano}-${mes}-${dia}`
}

// Situação de um agendamento: 'Cancelado', 'Concluído' ou 'Agendado'.
export function getAppointmentStatus(appointment) {
  if (appointment.status === 'Cancelado') return 'Cancelado'

  const inicio = new Date(appointment.dateTime)

  if (!Number.isNaN(inicio.getTime()) && inicio < new Date()) {
    return 'Concluído'
  }

  return 'Agendado'
}

// Remove serviços repetidos (mesmo nome), mantendo o primeiro.
export function uniqueByName(list) {
  return list.filter(
    (item, index) =>
      index ===
      list.findIndex(
        (other) =>
          other.name?.trim().toLowerCase() === item.name?.trim().toLowerCase()
      )
  )
}
