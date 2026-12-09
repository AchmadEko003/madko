<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isCommandPaletteOpen = useState<boolean>('cmd_palette_open', () => false)
const isMenuOpen = ref(false)
const isScrolled = ref(false)

function onScroll() {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 8
  }
}

function openPalette() {
  isCommandPaletteOpen.value = true
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 bg-paper/90 dark:bg-slate-950/90 backdrop-blur-md transition-all duration-200 border-b',
      isScrolled ? 'border-line dark:border-slate-800 shadow-sm' : 'border-transparent',
    ]"
  >
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="flex items-center gap-4 min-h-[4.25rem]">
        <!-- Brand -->
        <NuxtLink to="/" class="inline-flex items-center gap-2.5 font-bold tracking-[0.14em] text-ink dark:text-white hover:opacity-90">
          <UiAppBrandMark />
          <span>MADKO</span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1 ml-4" aria-label="Utama">
          <NuxtLink to="/#produk" class="inline-flex items-center min-h-[2.75rem] px-3 font-semibold text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white transition-colors">
            Aplikasi
          </NuxtLink>
          <a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 min-h-[2.75rem] px-3 font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
          >
            <span>MadTools</span>
            <span class="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-[10px] font-bold">Live ↗</span>
          </a>
          <NuxtLink to="/#faq" class="inline-flex items-center min-h-[2.75rem] px-3 font-semibold text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white transition-colors">
            Tanya
          </NuxtLink>
        </nav>

        <!-- Bar Actions -->
        <div class="flex items-center gap-2 ml-auto">
          <!-- Command Palette Trigger Button (Ctrl+K) -->
          <button
            type="button"
            @click="openPalette"
            aria-label="Cari aplikasi atau fitur (Ctrl+K)"
            title="Cari aplikasi atau fitur (Ctrl+K)"
            class="flex items-center gap-2 min-h-[2.5rem] px-3.5 rounded-full border border-line dark:border-slate-700 bg-snow dark:bg-slate-800 text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 transition-all select-none text-xs font-semibold cursor-pointer active:scale-95 shadow-xs"
          >
            <svg class="w-4 h-4 text-muted dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span class="hidden sm:inline">Cari...</span>
            <kbd class="hidden md:inline-block px-1.5 py-0.5 rounded bg-paper dark:bg-slate-900 border border-line dark:border-slate-700 text-[10px] text-muted dark:text-slate-400 font-bold font-mono">⌘K</kbd>
          </button>

          <!-- 9-dot Google-style Bento App Launcher -->
          <UiAppLauncher />

          <!-- Language Switcher (ID / EN) -->
          <UiLanguageSwitcher />

          <!-- Theme Toggle (Light / Dark) -->
          <UiThemeToggle />

          <!-- Primary External CTA -->
          <a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[2.75rem] px-5 rounded-full font-bold text-sm bg-ink dark:bg-white text-snow dark:text-ink hover:bg-ink-hover dark:hover:bg-slate-100 shadow-sm transition-all duration-200 select-none active:scale-[0.96]"
          >
            <span>Coba MadTools</span>
            <span>↗</span>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button
            type="button"
            @click="toggleMenu"
            :aria-expanded="isMenuOpen ? 'true' : 'false'"
            aria-label="Menu"
            class="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-full border border-line dark:border-slate-700 bg-snow dark:bg-slate-800 transition-all active:scale-95 cursor-pointer"
          >
            <span
              class="w-4 h-[2px] bg-ink dark:bg-white rounded-full transition-all duration-200"
              :class="isMenuOpen ? 'rotate-45 translate-y-2' : ''"
            ></span>
            <span
              class="w-4 h-[2px] bg-ink dark:bg-white rounded-full transition-all duration-200"
              :class="isMenuOpen ? 'opacity-0' : ''"
            ></span>
            <span
              class="w-4 h-[2px] bg-ink dark:bg-white rounded-full transition-all duration-200"
              :class="isMenuOpen ? '-rotate-45 -translate-y-2' : ''"
            ></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Dropdown Menu -->
    <div
      v-if="isMenuOpen"
      class="md:hidden bg-snow dark:bg-slate-900 border-b border-line dark:border-slate-800 px-4 py-4 space-y-1 animate-rise"
    >
      <NuxtLink to="/#produk" @click="closeMenu" class="block py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-slate-800">
        Aplikasi
      </NuxtLink>
      <a
        href="https://tools.madko.id"
        target="_blank"
        rel="noopener noreferrer"
        @click="closeMenu"
        class="flex items-center justify-between py-2.5 px-3 font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-paper dark:hover:bg-slate-800 rounded-xl"
      >
        <span>MadTools (Alat PDF)</span>
        <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-xs font-bold">Live ↗</span>
      </a>
      <NuxtLink to="/produk" @click="closeMenu" class="block py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-slate-800">
        Detail produk
      </NuxtLink>
      <NuxtLink to="/#faq" @click="closeMenu" class="block py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-slate-800">
        Tanya
      </NuxtLink>

      <div class="pt-3 border-t border-line/60 dark:border-slate-800">
        <a
          href="https://tools.madko.id"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMenu"
          class="flex items-center justify-center gap-1.5 w-full min-h-[2.75rem] px-5 rounded-full font-bold text-sm bg-ink dark:bg-white text-snow dark:text-ink"
        >
          <span>Coba MadTools ↗</span>
        </a>
      </div>
    </div>

    <!-- 3-color Spectrum Bar -->
    <UiSpectrumBar />
  </header>
</template>
