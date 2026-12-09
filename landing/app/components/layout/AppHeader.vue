<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const { t } = useLanguage()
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
      'sticky top-0 z-40 bg-paper/90 dark:bg-ink/90 backdrop-blur-md transition-all duration-200 border-b',
      isScrolled ? 'border-line dark:border-white/10 shadow-sm' : 'border-transparent',
    ]"
  >
    <div class="max-w-container mx-auto px-3 sm:px-6">
      <div class="flex items-center gap-2 sm:gap-4 min-h-[4rem] sm:min-h-[4.25rem]">
        <!-- Brand -->
        <NuxtLink to="/" aria-label="MADKO" class="inline-flex items-center hover:opacity-90 transition-opacity shrink-0">
          <img src="/logo-light.svg" alt="MADKO" class="h-5 sm:h-7 w-auto dark:hidden select-none" />
          <img src="/logo-dark.svg" alt="MADKO" class="h-5 sm:h-7 w-auto hidden dark:block select-none" />
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1 ml-4" aria-label="Utama">
          <NuxtLink to="/products" class="inline-flex items-center min-h-[2.75rem] px-3 font-semibold text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white transition-colors">
            {{ t('nav.products') }}
          </NuxtLink>
          <NuxtLink to="/#faq" class="inline-flex items-center min-h-[2.75rem] px-3 font-semibold text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white transition-colors">
            {{ t('nav.faq') }}
          </NuxtLink>
        </nav>

        <!-- Bar Actions -->
        <div class="flex items-center gap-1.5 sm:gap-2 ml-auto shrink-0">
          <!-- Command Palette Trigger Button (Ctrl+K) - Desktop/Tablet -->
          <button
            type="button"
            @click="openPalette"
            :aria-label="t('nav.searchAria')"
            :title="t('nav.searchAria')"
            class="hidden sm:flex items-center justify-center gap-2 min-h-[2.5rem] px-3.5 rounded-full border border-line dark:border-white/15 bg-snow dark:bg-ink-surface text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25 transition-all select-none text-xs font-semibold cursor-pointer active:scale-95 shadow-xs shrink-0"
          >
            <svg class="w-4 h-4 text-muted dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span class="hidden sm:inline">{{ t('nav.search') }}</span>
            <kbd class="hidden md:inline-block px-1.5 py-0.5 rounded bg-paper dark:bg-ink-surface border border-line dark:border-ink-light text-[10px] text-muted dark:text-slate-400 font-bold font-mono">Ctrl+K</kbd>
          </button>

          <!-- 9-dot Google-style Bento App Launcher -->
          <UiAppLauncher />

          <!-- Language Switcher (ID / EN) - Desktop/Tablet -->
          <div class="hidden sm:block">
            <UiLanguageSwitcher />
          </div>

          <!-- Theme Toggle (Light / Dark) -->
          <UiThemeToggle />

          <!-- Primary External CTA -->
          <!--a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[2.75rem] px-5 rounded-full font-bold text-sm bg-ink dark:bg-white text-snow dark:text-ink hover:bg-ink-hover dark:hover:bg-slate-100 shadow-sm transition-all duration-200 select-none active:scale-[0.96]"
          >
            <span>Coba MadTools</span>
            <span>↗</span>
          </a-->

          <!-- Mobile Hamburger Toggle -->
          <button
            type="button"
            @click="toggleMenu"
            :aria-expanded="isMenuOpen ? 'true' : 'false'"
            :aria-label="t('nav.menuAria')"
            class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full border border-line dark:border-ink-light bg-snow dark:bg-ink-elevated transition-all active:scale-95 cursor-pointer shrink-0"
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
      class="md:hidden bg-snow dark:bg-ink border-b border-line dark:border-white/10 px-4 py-4 space-y-1 animate-rise"
    >
      <button
        type="button"
        @click="closeMenu(); openPalette()"
        class="sm:hidden flex items-center gap-2.5 w-full py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-white/5 text-left"
      >
        <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span>{{ t('nav.searchFull') }}</span>
      </button>
      <NuxtLink to="/products" @click="closeMenu" class="block py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-ink-elevated">
        {{ t('nav.products') }}
      </NuxtLink>
      <NuxtLink to="/#faq" @click="closeMenu" class="block py-2.5 px-3 font-semibold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white rounded-xl hover:bg-paper dark:hover:bg-ink-elevated">
        {{ t('nav.faq') }}
      </NuxtLink>

      <div class="sm:hidden flex items-center justify-between py-2.5 px-3">
        <span class="text-sm font-semibold text-muted dark:text-slate-300">{{ t('nav.language') }}</span>
        <UiLanguageSwitcher />
      </div>
    </div>

    <!-- Brand Blue Accent Bar -->
    <div aria-hidden="true" class="h-1.5 w-full bg-blue shrink-0"></div>
  </header>
</template>
