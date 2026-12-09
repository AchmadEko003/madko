<script setup lang="ts">
import { ref, computed } from 'vue'

const { apps } = useConstellation()
const { t } = useLanguage()
const activeProduct = ref<string>('tools')

const currentProduct = computed(() => {
  return apps.find((p) => p.id === activeProduct.value) || apps[0]
})

function selectProduct(id: string) {
  if (apps.some((a) => a.id === id)) {
    activeProduct.value = id
  }
}

defineExpose({
  selectProduct,
})
</script>

<template>
  <section id="products" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Section Header -->
      <div class="mb-8">
        <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          {{ t('explorer.title') }}
        </h2>
        <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
          {{ t('explorer.subtitle') }}
          <NuxtLink to="/products" class="text-blue dark:text-cyan font-bold hover:underline ml-1">
            {{ t('explorer.detailLink') }}
          </NuxtLink>
        </p>
      </div>

      <!-- Explorer Grid: App Selector + Stage Preview -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Left Column: App Selector Cards + Growing Ecosystem Note -->
        <div class="lg:col-span-5 space-y-3" role="tablist" aria-label="Aplikasi Madko">
          <button
            v-for="prod in apps"
            :key="prod.id"
            type="button"
            role="tab"
            :aria-selected="activeProduct === prod.id ? 'true' : 'false'"
            @click="selectProduct(prod.id)"
            :class="[
              'w-full flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-200 select-none cursor-pointer',
              activeProduct === prod.id
                ? 'bg-snow dark:bg-ink-elevated border-line dark:border-ink-light shadow-lift scale-[1.01]'
                : 'bg-snow/50 dark:bg-ink-surface/40 border-line/60 dark:border-ink-border hover:bg-snow dark:hover:bg-ink-elevated/70 opacity-85 hover:opacity-100',
            ]"
          >
            <UiAppIcon :id="prod.id" :band="prod.band" size="md" :is-live="prod.isLive" />

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-base text-ink dark:text-white truncate">
                  {{ prod.name }}
                </span>
                <span
                  v-if="prod.isLive"
                  class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold uppercase shrink-0"
                >
                  Live
                </span>
                <span
                  v-else
                  class="px-2 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-[10px] font-extrabold uppercase shrink-0"
                >
                  Coming Soon
                </span>
              </div>
              <span class="text-xs sm:text-sm text-muted dark:text-slate-400 block mt-0.5">
                {{ t(`apps.${prod.id}.tagline`) }}
              </span>
            </div>
          </button>

          <!-- Growing Ecosystem Note -->
          <div class="p-4 rounded-2xl border border-dashed border-line dark:border-ink-light bg-paper/60 dark:bg-ink-surface/40 text-xs sm:text-sm text-muted dark:text-slate-400 leading-relaxed">
            <strong class="text-ink dark:text-white font-semibold block mb-1">{{ t('explorer.growingTitle') }}</strong>
            {{ t('explorer.growingDesc') }}
          </div>
        </div>

        <!-- Right Column: Stage Mockup Preview -->
        <div class="lg:col-span-7 bg-snow dark:bg-ink-surface border border-line dark:border-ink-light rounded-3xl shadow-lift overflow-hidden">
          <!-- Stage Top Bar -->
          <div class="p-4 sm:p-5 border-b border-line dark:border-ink-light flex items-center gap-2 bg-paper/50 dark:bg-ink-elevated/50">
            <span class="w-2.5 h-2.5 rounded-full bg-blue/30 shrink-0"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-blue/60 shrink-0"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
            <span class="ml-2 text-ink dark:text-white font-bold">
              {{ currentProduct?.name }}
            </span>
            <div class="ml-auto flex items-center gap-3 text-xs sm:text-sm">
              <a
                v-if="currentProduct?.url"
                :href="currentProduct.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
              >
                {{ t('explorer.visitSite') }}
              </a>
              <NuxtLink
                :to="`/products#${activeProduct}`"
                class="text-blue dark:text-cyan font-bold hover:underline"
              >
                {{ t('explorer.detailShort') }}
              </NuxtLink>
            </div>
          </div>

          <!-- Stage Body -->
          <div class="p-6 min-h-[22rem] flex flex-col justify-center">
            <!-- MadTools Mock -->
            <div v-if="activeProduct === 'tools'" class="space-y-4 animate-rise">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <h3 class="font-display text-2xl font-bold text-ink dark:text-white">{{ t('explorer.toolsHeading') }}</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    {{ t('explorer.liveNow') }}
                  </span>
                </div>
                <p class="text-muted dark:text-slate-400 text-sm sm:text-base">
                  {{ t('explorer.toolsDesc') }}
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fMerge') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fMergeSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fCompress') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fCompressSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fSign') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fSignSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fConvert') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fConvertSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fForm') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fFormSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">{{ t('explorer.fSplit') }}</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">{{ t('explorer.fSplitSub') }}</span>
                </div>
              </div>

              <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-muted dark:text-slate-400 flex items-center gap-1.5 font-medium">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  {{ t('explorer.toolsFooter') }}
                </span>
                <a
                  href="https://tools.madko.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink dark:bg-white text-snow dark:text-ink text-xs font-bold hover:opacity-90 transition-all active:scale-95"
                >
                  {{ t('explorer.openTools') }}
                </a>
              </div>
            </div>

            <!-- MadExtractor Mock -->
            <div v-else class="space-y-4 animate-rise">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <h3 class="font-display text-2xl font-bold text-ink dark:text-white">{{ t('explorer.extractorHeading') }}</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
                    {{ t('explorer.comingSoon') }}
                  </span>
                </div>
                <p class="text-muted dark:text-slate-400 text-sm sm:text-base">
                  {{ t('explorer.extractorDesc') }}
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light">
                  <span class="text-xs font-bold text-ink dark:text-white block">Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">{{ t('explorer.exExtractSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light">
                  <span class="text-xs font-bold text-ink dark:text-white block">Archive</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">{{ t('explorer.exArchiveSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light">
                  <span class="text-xs font-bold text-ink dark:text-white block">Peek Before Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">{{ t('explorer.exPeekSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light">
                  <span class="text-xs font-bold text-ink dark:text-white block">Partial Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">{{ t('explorer.exPartialSub') }}</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light sm:col-span-2">
                  <span class="text-xs font-bold text-violet dark:text-violet-300 block">Auto Delete After Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">{{ t('explorer.exAutoDeleteSub') }}</span>
                </div>
              </div>

              <div class="p-4 rounded-2xl bg-violet/5 dark:bg-violet/10 border border-violet/20 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-muted dark:text-slate-300">
                  {{ t('explorer.extractorFooter') }}
                </span>
                <NuxtLink
                  to="/products#extractor"
                  class="text-xs font-bold text-violet dark:text-violet-300 hover:underline"
                >
                  {{ t('explorer.extractorPlanLink') }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
