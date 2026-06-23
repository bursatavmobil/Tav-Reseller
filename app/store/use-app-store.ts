import { create } from 'zustand'

interface AppState {
    isSidebarOpen: boolean
    toggleSidebar: () => void
    userSaldo: number
    setSaldo: (amount: number) => void

    authToken: string | null
    setToken: (token: string | null) => void
    initTokenFromStorage: () => void
}

export const useAppStore = create<AppState>((set) => ({
    isSidebarOpen: true,
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    userSaldo: 0,
    setSaldo: (amount) => set({ userSaldo: amount }),

    authToken: null,
    setToken: (token) => {
        if (typeof window !== 'undefined') {
            if (token) localStorage.setItem('token', token)
            else localStorage.removeItem('token')
        }
        set({ authToken: token })
    },
    initTokenFromStorage: () => {
        if (typeof window === 'undefined') return
        const t = localStorage.getItem('token')
        set({ authToken: t })
    },
}))