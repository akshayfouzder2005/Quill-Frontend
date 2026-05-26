import api, { setTokens } from '../lib/axios'
import type { TokenResponse, User } from '../types'



export async function login(email: string, password: string): Promise<void> {
    const { data } = await api.post<TokenResponse>('/api/v1/auth/login', {
        email,
        password,
    })
    setTokens(data.access_token, data.refresh_token)
}

export async function register(
    email: string,
    username: string,
    password: string
): Promise<void> {
    const { data } = await api.post<TokenResponse>('/api/v1/auth/register', {
        email,
        username,
        password,
    })
    setTokens(data.access_token, data.refresh_token)
}

export async function getMe(): Promise<User> {
    const { data } = await api.get<User>('/api/v1/auth/me')
    return data
}

export async function logout(): Promise<void> {
    const { clearTokens } = await import('../lib/axios')
    clearTokens()
}