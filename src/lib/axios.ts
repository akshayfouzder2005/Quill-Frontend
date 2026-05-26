import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { 'Content-Type': 'application/json' },
})

// Attach access token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// On 401 — attempt token refresh
api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const original = error.config

        if (error.response?.status === 401 && !original._retry) {
            original._retry = true

            const refresh = localStorage.getItem('refresh_token')
            if (!refresh) {
                clearTokens()
                window.location.href = '/login'
                return Promise.reject(error)
            }

            try {
                const { data } = await axios.post(
                    `${import.meta.env.VITE_API_URL}/api/v1/auth/refresh`,
                    { refresh_token: refresh }
                )
                setTokens(data.access_token, data.refresh_token)
                original.headers.Authorization = `Bearer ${data.access_token}`
                return api(original)
            } catch {
                clearTokens()
                window.location.href = '/login'
                return Promise.reject(error)
            }
        }

        return Promise.reject(error)
    }
)

export function setTokens(access: string, refresh: string) {
    localStorage.setItem('access_token', access)
    localStorage.setItem('refresh_token', refresh)
}

export function clearTokens() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
}

export function getAccessToken() {
    return localStorage.getItem('access_token')
}

export default api