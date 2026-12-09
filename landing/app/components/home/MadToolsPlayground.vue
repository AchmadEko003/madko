<script setup lang="ts">
import { ref } from 'vue'

const { t } = useLanguage()
const activeTool = ref<'compress' | 'merge'>('compress')
const isProcessing = ref(false)
const progress = ref(0)
const resultReady = ref(false)

// Compress tool state
const compressLevel = ref<'balanced' | 'high' | 'light'>('balanced')
const originalSize = 8.6
const compressedSize = computed(() => {
  if (compressLevel.value === 'high') return 2.1
  if (compressLevel.value === 'light') return 5.2
  return 3.4
})
const savingsPercent = computed(() => {
  return Math.round(((originalSize - compressedSize.value) / originalSize) * 100)
})

// Merge tool state
const mergeFiles = ref([
  { id: 1, name: 'Proposal_Q4_Madko.pdf', size: '2.4 MB', pages: 8 },
  { id: 2, name: 'Lampiran_Anggaran.pdf', size: '1.1 MB', pages: 3 },
  { id: 3, name: 'Surat_Persetujuan.pdf', size: '0.8 MB', pages: 2 },
])

function runSimulation() {
  isProcessing.value = true
  progress.value = 10
  resultReady.value = false

  const interval = setInterval(() => {
    progress.value += 20
    if (progress.value >= 100) {
      clearInterval(interval)
      isProcessing.value = false
      resultReady.value = true
    }
  }, 120)
}

function resetDemo() {
  resultReady.value = false
  progress.value = 0
}

function selectTool(tool: 'compress' | 'merge') {
  activeTool.value = tool
  resetDemo()
}
</script>

<template>
  <section class="py-12 sm:py-16 bg-slate-50 dark:bg-ink-surface/60 border-y border-line dark:border-ink-border transition-colors">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-3">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {{ t('playground.kicker') }}
          </div>
          <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
            {{ t('playground.title') }}
          </h2>
          <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
            {{ t('playground.desc') }}
          </p>
        </div>

        <a
          href="https://tools.madko.id"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink dark:bg-white text-snow dark:text-ink font-semibold text-sm hover:opacity-90 transition-all active:scale-95 shadow-lift shrink-0"
        >
          <span>{{ t('playground.openFull') }}</span>
          <span>↗</span>
        </a>
      </div>

      <!-- Playground Card Container -->
      <div class="bg-snow dark:bg-ink-elevated rounded-3xl border border-line dark:border-ink-light shadow-lift overflow-hidden">
        <!-- Interactive Tool Tabs -->
        <div class="flex border-b border-line dark:border-ink-light bg-paper/50 dark:bg-ink-elevated/50 p-2 gap-2 overflow-x-auto">
          <button
            type="button"
            @click="selectTool('compress')"
            :class="[
              'flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all select-none cursor-pointer',
              activeTool === 'compress'
                ? 'bg-snow dark:bg-ink-light text-blue dark:text-cyan shadow-sm'
                : 'text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white',
            ]"
          >
            <span>🗜️</span>
            <span>{{ t('playground.tabCompress') }}</span>
          </button>

          <button
            type="button"
            @click="selectTool('merge')"
            :class="[
              'flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all select-none cursor-pointer',
              activeTool === 'merge'
                ? 'bg-snow dark:bg-ink-light text-blue dark:text-cyan shadow-sm'
                : 'text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white',
            ]"
          >
            <span>📑</span>
            <span>{{ t('playground.tabMerge') }}</span>
          </button>
        </div>

        <!-- Playground Body Area -->
        <div class="p-4 sm:p-10">
          <!-- 1. COMPRESS SIMULATION -->
          <div v-if="activeTool === 'compress'" class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-paper dark:bg-ink-surface border border-line dark:border-ink-light">
              <div class="flex items-center gap-3.5 min-w-0">
                <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold flex items-center justify-center text-base sm:text-xl shrink-0">
                  PDF
                </div>
                <div class="min-w-0 flex-1">
                  <h4 class="font-bold text-ink dark:text-white text-sm sm:text-base truncate" title="Proposal_Studio_Madko_2026.pdf">Proposal_Studio_Madko_2026.pdf</h4>
                  <p class="text-xs text-muted dark:text-slate-400 mt-0.5">{{ t('playground.origSize') }} <strong>{{ originalSize }} MB</strong> (18 {{ t('playground.pagesUnit') }})</p>
                </div>
              </div>

              <!-- Level selector -->
              <div class="grid grid-cols-3 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  @click="compressLevel = 'light'; resetDemo()"
                  :class="[
                    'px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer',
                    compressLevel === 'light' ? 'bg-ink text-snow dark:bg-white dark:text-ink' : 'bg-snow dark:bg-ink-elevated text-muted border border-line dark:border-ink-light',
                  ]"
                >
                  {{ t('playground.levelLight') }}
                </button>
                <button
                  type="button"
                  @click="compressLevel = 'balanced'; resetDemo()"
                  :class="[
                    'px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer',
                    compressLevel === 'balanced' ? 'bg-ink text-snow dark:bg-white dark:text-ink' : 'bg-snow dark:bg-ink-elevated text-muted border border-line dark:border-ink-light',
                  ]"
                >
                  {{ t('playground.levelBalanced') }}
                </button>
                <button
                  type="button"
                  @click="compressLevel = 'high'; resetDemo()"
                  :class="[
                    'px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer',
                    compressLevel === 'high' ? 'bg-ink text-snow dark:bg-white dark:text-ink' : 'bg-snow dark:bg-ink-elevated text-muted border border-line dark:border-ink-light',
                  ]"
                >
                  {{ t('playground.levelHigh') }}
                </button>
              </div>
            </div>

            <!-- Action & Progress -->
            <div class="text-center py-4">
              <div v-if="!isProcessing && !resultReady">
                <UiAppButton variant="ink" size="lg" class="w-full sm:w-auto text-sm sm:text-base" @click="runSimulation">
                  {{ t('playground.runCompress') }}
                </UiAppButton>
                <p class="text-xs text-muted dark:text-slate-400 mt-2">
                  {{ t('playground.localNote') }}
                </p>
              </div>

              <div v-else-if="isProcessing" class="max-w-md mx-auto space-y-3">
                <div class="flex items-center justify-between text-xs font-bold text-ink dark:text-slate-300">
                  <span>{{ t('playground.processingWasm') }}</span>
                  <span>{{ progress }}%</span>
                </div>
                <div class="w-full h-3 rounded-full bg-slate-200 dark:bg-ink-light overflow-hidden">
                  <div
                    class="h-full bg-blue transition-all duration-150 rounded-full"
                    :style="{ width: `${progress}%` }"
                  ></div>
                </div>
                <p class="text-[11px] text-muted">{{ t('playground.zeroKb') }}</p>
              </div>

              <div v-else-if="resultReady" class="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 max-w-lg mx-auto animate-rise">
                <span class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xl font-bold mb-2">
                  ✓
                </span>
                <h4 class="font-bold text-lg text-ink dark:text-white">{{ t('playground.compressDoneTitle') }}</h4>
                <p class="text-sm text-emerald-800 dark:text-emerald-300 mt-1">
                  {{ t('playground.compressDonePrefix') }} <strong>{{ originalSize }} MB</strong> {{ t('playground.compressDoneTo') }} <strong>{{ compressedSize }} MB</strong> ({{ t('playground.compressDoneSave') }} {{ savingsPercent }}%).
                </p>

                <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
                  <a
                    href="https://tools.madko.id/tools/kompres"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full sm:w-auto text-center px-5 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-sm"
                  >
                    {{ t('playground.openRealCompress') }}
                  </a>
                  <button
                    type="button"
                    @click="resetDemo"
                    class="w-full sm:w-auto px-4 py-2 rounded-full bg-snow dark:bg-ink-elevated text-muted dark:text-slate-300 text-xs font-bold border border-line dark:border-ink-light hover:text-ink cursor-pointer"
                  >
                    {{ t('playground.tryAgain') }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. MERGE SIMULATION -->
          <div v-else-if="activeTool === 'merge'" class="space-y-6">
            <p class="text-sm text-muted dark:text-slate-400">
              {{ t('playground.mergeIntro') }}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                v-for="(f, i) in mergeFiles"
                :key="f.id"
                class="p-4 rounded-2xl bg-paper dark:bg-ink-surface border border-line dark:border-ink-light relative"
              >
                <span class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-snow dark:bg-ink-elevated text-[10px] font-bold text-muted border border-line dark:border-ink-light">
                  #{{ i + 1 }}
                </span>
                <div class="w-9 h-9 rounded-lg bg-blue/10 text-blue font-bold flex items-center justify-center text-sm mb-2">
                  PDF
                </div>
                <strong class="text-xs font-bold text-ink dark:text-white block truncate">{{ f.name }}</strong>
                <span class="text-[11px] text-muted dark:text-slate-400">{{ f.size }} • {{ f.pages }} {{ t('playground.pagesShort') }}</span>
              </div>
            </div>

            <div class="text-center pt-2">
              <div v-if="!isProcessing && !resultReady">
                <UiAppButton variant="ink" size="lg" @click="runSimulation">
                  {{ t('playground.mergeBtn') }}
                </UiAppButton>
              </div>

              <div v-else-if="isProcessing" class="max-w-md mx-auto space-y-3">
                <div class="flex items-center justify-between text-xs font-bold text-ink dark:text-slate-300">
                  <span>{{ t('playground.mergingDocs') }}</span>
                  <span>{{ progress }}%</span>
                </div>
                <div class="w-full h-3 rounded-full bg-slate-200 dark:bg-ink-light overflow-hidden">
                  <div class="h-full bg-blue transition-all duration-150 rounded-full" :style="{ width: `${progress}%` }"></div>
                </div>
              </div>

              <div v-else-if="resultReady" class="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 max-w-lg mx-auto animate-rise">
                <span class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xl font-bold mb-2">
                  ✓
                </span>
                <h4 class="font-bold text-lg text-ink dark:text-white">{{ t('playground.mergeDoneTitle') }}</h4>
                <p class="text-sm text-emerald-800 dark:text-emerald-300 mt-1 break-words">
                  {{ t('playground.mergeDonePrefix') }} <strong>Dokumen_Gabungan_Madko.pdf</strong>.
                </p>

                <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
                  <a
                    href="https://tools.madko.id/tools/gabung"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full sm:w-auto text-center px-5 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-sm"
                  >
                    {{ t('playground.openRealMerge') }}
                  </a>
                  <button
                    type="button"
                    @click="resetDemo"
                    class="w-full sm:w-auto px-4 py-2 rounded-full bg-snow dark:bg-ink-elevated text-muted dark:text-slate-300 text-xs font-bold border border-line dark:border-ink-light hover:text-ink cursor-pointer"
                  >
                    {{ t('playground.reset') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
