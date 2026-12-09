import { ref, onMounted } from 'vue'

export interface AppDefinition {
  id: string
  name: string
  shortName: string
  tagline: string
  group: 'Dokumen' | 'Arsip & Ekstraksi'
  band: 'cyan' | 'blue' | 'violet'
  isLive?: boolean
  url?: string
}

export const APPS_LIST: AppDefinition[] = [
  {
    id: 'tools',
    name: 'MadTools',
    shortName: 'MadTools',
    tagline: 'Alat PDF & konversi dokumen 100% lokal di browser.',
    group: 'Dokumen',
    band: 'blue',
    isLive: true,
    url: 'https://tools.madko.id',
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    shortName: 'MadExtractor',
    tagline: 'Extract, archive, peek before extract, partial extract, & auto delete after extract.',
    group: 'Arsip & Ekstraksi',
    band: 'violet',
    isLive: false,
  },
]

const STORE_KEY = 'madko-constellation'

export function useConstellation() {
  const picked = useState<string[]>('constellation_picked', () => ['tools'])

  function saveStore() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(picked.value))
      } catch {
        // ignore
      }
    }
  }

  function loadStored() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORE_KEY)
      if (!raw) return
      const ids = JSON.parse(raw)
      if (Array.isArray(ids)) {
        const valid = ids.filter((id) => APPS_LIST.some((a) => a.id === id))
        picked.value = valid
      }
    } catch {
      // ignore parsing errors
    }
  }

  function togglePick(id: string) {
    const idx = picked.value.indexOf(id)
    if (idx === -1) {
      picked.value.push(id)
    } else {
      picked.value.splice(idx, 1)
    }
    saveStore()
  }

  function selectAll() {
    picked.value = APPS_LIST.map((a) => a.id)
    saveStore()
  }

  function clearAll() {
    picked.value = []
    saveStore()
  }

  function isPicked(id: string): boolean {
    return picked.value.includes(id)
  }

  onMounted(() => {
    loadStored()
  })

  return {
    apps: APPS_LIST,
    picked,
    togglePick,
    selectAll,
    clearAll,
    isPicked,
  }
}
