import { ref, onMounted } from 'vue'

export type ThemeMode = 'light' | 'dark'

const THEME_KEY = 'madko-theme'

export function useTheme() {
  const currentTheme = useState<ThemeMode>('theme_mode', () => 'light')

  function applyTheme(theme: ThemeMode) {
    currentTheme.value = theme
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      if (theme === 'dark') {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
      try {
        localStorage.setItem(THEME_KEY, theme)
      } catch {
        // ignore
      }
    }
  }

  function toggleTheme() {
    const next = currentTheme.value === 'dark' ? 'light' : 'dark'
    applyTheme(next)
  }

  function initTheme() {
    if (typeof window === 'undefined') return
    try {
      const stored = localStorage.getItem(THEME_KEY) as ThemeMode | null
      if (stored === 'dark' || stored === 'light') {
        applyTheme(stored)
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark')
      } else {
        applyTheme('light')
      }
    } catch {
      applyTheme('light')
    }
  }

  onMounted(() => {
    initTheme()
  })

  return {
    currentTheme,
    applyTheme,
    toggleTheme,
    initTheme,
  }
}
