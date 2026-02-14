import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'sepia'

interface SettingsStore {
    theme: Theme
    defaultZoom: number
    pageTransition: boolean

    setTheme: (theme: Theme) => void
    setDefaultZoom: (zoom: number) => void
    togglePageTransition: () => void
    applyTheme: () => void
}

export const useSettingsStore = create<SettingsStore>()(
    persist(
        (set, get) => ({
            theme: 'dark',
            defaultZoom: 1.0,
            pageTransition: true,

            setTheme: (theme) => {
                set({ theme })
                document.documentElement.setAttribute('data-theme', theme)
            },

            setDefaultZoom: (zoom) => set({ defaultZoom: Math.max(0.5, Math.min(3.0, zoom)) }),

            togglePageTransition: () => set((s) => ({ pageTransition: !s.pageTransition })),

            applyTheme: () => {
                const { theme } = get()
                document.documentElement.setAttribute('data-theme', theme)
            },
        }),
        {
            name: 'ebv-settings',
        }
    )
)
