import { ref } from 'vue'

export type LocaleCode = 'id' | 'en'

const translations: Record<LocaleCode, Record<string, string>> = {
  id: {
    'brand.tagline': 'Satu palet. Satu ruang kreatif untuk berbagai aplikasi Madko.',
    'nav.products': 'Aplikasi',
    'nav.detail': 'Detail produk',
    'nav.ecosystem': 'Ekosistem',
    'nav.faq': 'Tanya',
    'hero.kicker': 'Ruang kreatif & aplikasi digital',
    'hero.title': 'Satu ruang asik, untuk banyak aplikasi.',
    'hero.desc': 'Madko adalah rumah bagi berbagai aplikasi. Mulai dari MadTools yang sudah live, disusul MadExtractor, dan hal seru lainnya.',
    'hero.cta.start': 'Coba MadTools sekarang',
    'hero.cta.explore': 'Jelajahi semua app',
    'hero.dockTitle': 'Daftar aplikasi dari Madko — klik buat intip',
    'hero.promise1': 'Tanpa login, langsung pakai',
    'hero.promise2': 'MadTools Live · MadExtractor Segera',
    'hero.promise3': 'Privasi & lokal di perangkatmu',
    'hero.swatch.note': 'Pilih aplikasi untuk melihat pratinjaunya.',
  },
  en: {
    'brand.tagline': 'One palette. One creative space for Madko web apps, utilities, games, and digital art.',
    'nav.products': 'Apps',
    'nav.detail': 'Product Details',
    'nav.ecosystem': 'Ecosystem',
    'nav.faq': 'FAQ',
    'hero.kicker': 'Creative space & digital apps',
    'hero.title': 'One fun space, for many apps.',
    'hero.desc': 'Madko is home to practical web apps, casual games, and digital art projects. Starting with MadTools (live now), followed by MadExtractor, and more.',
    'hero.cta.start': 'Try MadTools now',
    'hero.cta.explore': 'Explore apps & projects',
    'hero.dockTitle': 'Apps & projects from Madko — click to peek',
    'hero.promise1': 'No sign-in, ready to use',
    'hero.promise2': 'MadTools Live · MadExtractor Soon',
    'hero.promise3': 'Private & local-first',
    'hero.swatch.note': 'Pick any app to preview it.',
  },
}

export function useLanguage() {
  const currentLocale = useState<LocaleCode>('current_locale', () => 'id')

  function setLanguage(code: LocaleCode) {
    currentLocale.value = code
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', code)
      try {
        localStorage.setItem('madko-locale', code)
      } catch {
        // ignore
      }
    }
  }

  function toggleLanguage() {
    setLanguage(currentLocale.value === 'id' ? 'en' : 'id')
  }

  function t(key: string): string {
    return translations[currentLocale.value]?.[key] || translations.id[key] || key
  }

  onMounted(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('madko-locale') as LocaleCode | null
        if (stored === 'id' || stored === 'en') {
          setLanguage(stored)
        }
      } catch {
        // ignore
      }
    }
  })

  return {
    currentLocale,
    setLanguage,
    toggleLanguage,
    t,
  }
}
