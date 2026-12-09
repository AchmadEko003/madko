<script setup lang="ts">
const { t } = useLanguage()
const { apps } = useConstellation()

const emit = defineEmits<{
  (e: 'selectProduct', id: string): void
}>()

function scrollToProducts() {
  if (typeof document !== 'undefined') {
    const el = document.getElementById('produk')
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
    <div class="absolute -top-10 left-1/4 w-80 h-80 bg-cyan/15 rounded-full blur-3xl pointer-events-none -z-10"></div>
    <div class="absolute top-16 right-1/4 w-96 h-96 bg-blue/15 rounded-full blur-3xl pointer-events-none -z-10"></div>
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[32rem] h-64 bg-violet/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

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
            MadTools sudah live ↗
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
          <UiAppButton href="#produk" variant="ghost" size="lg">
            {{ t('hero.cta.explore') }}
          </UiAppButton>
        </div>
      </div>

      <!-- Interactive Umbrella App Dock -->
      <div class="mt-10 sm:mt-12 max-w-4xl mx-auto animate-rise d4">
        <div class="bg-snow/90 dark:bg-slate-900/90 backdrop-blur-md border border-line dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-lift">
          <!-- Dock Top Bar -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-line/70 dark:border-slate-800">
            <div class="flex items-center gap-2.5">
              <UiAppBrandMark size="sm" />
              <span class="text-xs sm:text-sm font-bold text-ink dark:text-white">
                {{ t('hero.dockTitle') }}
              </span>
            </div>
            <span class="text-xs font-semibold text-muted dark:text-slate-400">
              1 Live · 1 Coming Soon
            </span>
          </div>

          <!-- 3-Card Umbrella Suite Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              v-for="app in apps"
              :key="app.id"
              type="button"
              @click="pickProduct(app.id)"
              :class="[
                'group relative flex flex-col justify-between text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none active:scale-[0.98]',
                app.isLive
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/25 border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                  : 'bg-violet/5 dark:bg-violet/10 border-violet/25 hover:border-violet/50 hover:bg-violet/10 dark:hover:bg-violet/15',
              ]"
            >
              <div class="flex items-start justify-between gap-3 mb-3">
                <UiAppIcon
                  :id="app.id"
                  :band="app.band"
                  size="md"
                  :is-live="app.isLive"
                  :show-live-dot="app.isLive"
                  class="group-hover:scale-105"
                />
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
              </div>

              <div>
                <h3 class="font-bold text-base text-ink dark:text-white">
                  {{ app.name }}
                </h3>
                <p class="text-xs text-muted dark:text-slate-400 mt-1 leading-relaxed">
                  {{ app.tagline }}
                </p>
              </div>
            </button>

            <!-- Next Apps Teaser Card -->
            <div class="flex flex-col justify-between p-4 rounded-2xl border border-dashed border-line dark:border-slate-700 bg-paper/40 dark:bg-slate-800/30">
              <div class="flex items-center gap-1.5 mb-3">
                <span class="w-2.5 h-2.5 rounded-full bg-cyan"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-blue"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-violet"></span>
              </div>
              <div>
                <h3 class="font-bold text-base text-ink dark:text-white">
                  Aplikasi Berikutnya
                </h3>
                <p class="text-xs text-muted dark:text-slate-400 mt-1 leading-relaxed">
                  Lagi diracik untuk dunia Madko—mulai dari utilitas praktis, eksperimen seni, sampai game santai.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Casual Trust Strip -->
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-6 text-xs sm:text-sm font-semibold text-muted dark:text-slate-300">
          <span class="inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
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
            <svg class="w-4 h-4 text-cyan shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ t('hero.promise3') }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
