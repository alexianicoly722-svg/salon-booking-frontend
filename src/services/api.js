const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}

export function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

/**
 * Faz a chamada para o back-end.
 * - Envia o token JWT automaticamente (se existir).
 * - Em caso de erro, lança um Error com a mensagem que veio do servidor.
 * - Se o token expirar (401), limpa a sessão e avisa o app.
 */
export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {}
  const token = getToken()

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (auth && token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor. Verifique se o back-end está rodando.'
    )
  }

  const text = await response.text()
  let data = null

  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    if (response.status === 401 && auth && token) {
      clearSession()
      window.dispatchEvent(new Event('auth:expired'))
    }

    const error = new Error(data?.message || 'Ocorreu um erro inesperado.')
    error.status = response.status
    throw error
  }

  return data
}
