<script setup lang="ts">
const { t } = useLanguage()
const { apps } = useConstellation()

const emit = defineEmits<{
  (e: 'selectProduct', id: string): void
}>()

function scrollToProducts() {
  if (typeof document !== 'undefined') {
    const el = document.getElementById('products')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

function pickProduct(id: string) {
  emit('selectProduct', id)
  scrollToProducts()
}
</script>

<template>
  <section class="pt-10 pb-14 md:pt-16 md:pb-20 relative overflow-hidden">
    <!-- Ambient palette glow -->
    <div class="absolute -top-10 left-1/4 w-80 h-80 bg-blue/15 rounded-full blur-3xl pointer-events-none -z-10"></div>
    <div class="absolute top-16 right-1/4 w-96 h-96 bg-blue/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Centered Umbrella Intro -->
      <div class="text-center max-w-3xl mx-auto">
        <!-- Kicker + Live Pill -->
        <div class="inline-flex flex-wrap items-center justify-center gap-2 mb-5 animate-rise">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue/10 dark:bg-blue/20 border border-blue/20 text-blue dark:text-cyan text-xs sm:text-sm font-bold">
            <span class="w-2 h-2 rounded-full bg-blue dark:bg-cyan animate-pulse"></span>
            {{ t('hero.kicker') }}
          </span>
          <a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-colors"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            {{ t('hero.livePill') }}
          </a>
        </div>

        <!-- Main Title -->
        <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-ink dark:text-white animate-rise d1">
          {{ t('hero.title') }}
        </h1>

        <!-- Description -->
        <p class="mt-4 sm:mt-5 text-muted dark:text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto animate-rise d2">
          {{ t('hero.desc') }}
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 mt-7 animate-rise d3">
          <a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-6 rounded-full font-bold text-lg bg-blue text-snow hover:bg-blue-hover shadow-glow hover:scale-[1.02] transition-all select-none active:scale-[0.96]"
          >
            <span>{{ t('hero.cta.start') }}</span>
            <span>↗</span>
          </a>
          <UiAppButton href="#products" variant="ghost" size="lg">
            {{ t('hero.cta.explore') }}
          </UiAppButton>
        </div>
      </div>

      <!-- Compact Quick-Launch Pill Strip -->
      <div class="mt-9 sm:mt-11 max-w-3xl mx-auto animate-rise d4">
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <button
            v-for="app in apps"
            :key="app.id"
            type="button"
            @click="pickProduct(app.id)"
            :class="[
              'group inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer select-none active:scale-[0.97]',
              app.isLive
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/30 hover:border-emerald-500/60 text-ink dark:text-white'
                : 'bg-snow/90 dark:bg-ink-surface border-line dark:border-ink-border hover:border-blue/50 text-ink dark:text-white',
            ]"
          >
            <UiAppIcon
              :id="app.id"
              :band="app.band"
              size="sm"
              :is-live="app.isLive"
              :show-live-dot="app.isLive"
            />
            <span>{{ app.name }}</span>
            <span
              v-if="app.isLive"
              class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold uppercase"
            >
              Live
            </span>
            <span
              v-else
              class="px-2 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-[10px] font-extrabold uppercase"
            >
              Coming Soon
            </span>
          </button>
        </div>

        <!-- Casual Trust Strip -->
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-6 text-xs sm:text-sm font-semibold text-muted dark:text-slate-300">
          <span class="inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-blue shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ t('hero.promise1') }}
          </span>
          <span class="inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-blue shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ t('hero.promise2') }}
          </span>
          <span class="inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-blue shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ t('hero.promise3') }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
