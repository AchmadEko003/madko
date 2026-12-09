<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const { t } = useLanguage()
const showScrollTop = ref(false)

function checkScroll() {
  if (typeof window !== 'undefined') {
    showScrollTop.value = window.scrollY > 400
  }
}

function scrollToTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-paper dark:bg-ink font-sans text-ink dark:text-slate-100 antialiased selection:bg-blue selection:text-paper transition-colors duration-200">
    <!-- Skip to content for accessibility -->
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-ink focus:text-snow focus:rounded-full focus:shadow-lift"
    >
      {{ t('app.skipToContent') }}
    </a>

    <!-- Top Navigation Header -->
    <LayoutAppHeader />

    <!-- Main Content -->
    <div class="flex-1">
      <NuxtRouteAnnouncer />
      <NuxtPage />
    </div>

    <!-- Site Footer -->
    <LayoutAppFooter />

    <!-- Global Toast Notifications -->
    <UiAppToast />

    <!-- Global Command Palette (Ctrl+K / Cmd+K) -->
    <UiCommandPalette />

    <!-- Back to Top Floating Button -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2 scale-90"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-2 scale-90"
    >
      <button
        v-if="showScrollTop"
        type="button"
        @click="scrollToTop"
        :aria-label="t('app.backToTop')"
        class="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-snow dark:bg-ink-elevated text-ink dark:text-white border border-line dark:border-ink-light shadow-lift flex items-center justify-center hover:bg-paper dark:hover:bg-ink-light hover:scale-105 active:scale-95 transition-all cursor-pointer"
        :title="t('app.backToTop')"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </Transition>
  </div>
</template>
