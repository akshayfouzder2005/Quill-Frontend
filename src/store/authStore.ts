import { create } from 'zustand'
import type { User } from '../types'

interface AuthState {
    user: User | null
    setUser: (user: User | null) => void
    isAuthenticated: boolean
    setAuthenticated: (val: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: !!localStorage.getItem('access_token'),
    setUser: (user) => set({ user }),
    setAuthenticated: (val) => set({ isAuthenticated: val }),
}))