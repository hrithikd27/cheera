import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cheera_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error.config?.url ?? ''
    // Only auto-logout on 401s that aren't from auth endpoints themselves.
    // Auth endpoints (login/register) return 401 for expected reasons (wrong
    // password) — let the page component show the error toast instead.
    if (error.response?.status === 401 && !url.includes('/auth/')) {
      localStorage.removeItem('cheera_token')
      localStorage.removeItem('cheera_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
