<script setup lang="ts">
import { computed } from 'vue'

const { apps, picked, togglePick, selectAll, clearAll, isPicked } = useConstellation()
const { t } = useLanguage()

const countText = computed(() => {
  const n = picked.value.length
  if (n === 0) return 'Belum ada aplikasi'
  if (n === 1) return '1 aplikasi dalam satu akun'
  return `${n} aplikasi dalam satu akun`
})

function applyPreset(ids: string[]) {
  clearAll()
  for (const id of ids) {
    togglePick(id)
  }
}
</script>

<template>
  <section id="rakit" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left: Intro & Pick Buttons -->
        <div class="lg:col-span-7">
          <div class="mb-6">
            <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
              {{ t('builder.title') }}
            </h2>
            <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
              {{ t('builder.desc') }}
            </p>
          </div>

          <!-- Helpful 1-Click Presets for User Friendliness -->
          <div class="mb-5 p-4 rounded-2xl bg-paper dark:bg-slate-800/60 border border-line dark:border-slate-700">
            <span class="text-xs font-bold text-muted dark:text-slate-400 uppercase tracking-wider block mb-2.5">
              ⚡ Rekomendasi Cepat (1-Klik):
            </span>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                @click="applyPreset(['mail', 'drive', 'tools'])"
                class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-snow dark:bg-slate-800 border border-line dark:border-slate-700 hover:border-blue text-ink dark:text-slate-200 transition-all select-none active:scale-95 shadow-sm"
              >
                🎓 Pelajar / Kreator (Mail + Drive + MadTools)
              </button>
              <button
                type="button"
                @click="applyPreset(['mail', 'meet', 'calendar', 'docs', 'sheets', 'drive'])"
                class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-snow dark:bg-slate-800 border border-line dark:border-slate-700 hover:border-blue text-ink dark:text-slate-200 transition-all select-none active:scale-95 shadow-sm"
              >
                💼 Bisnis & Kantor (6 Aplikasi)
              </button>
              <button
                type="button"
                @click="applyPreset(['keys', 'lock', 'tunnel', 'drive'])"
                class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-snow dark:bg-slate-800 border border-line dark:border-slate-700 hover:border-blue text-ink dark:text-slate-200 transition-all select-none active:scale-95 shadow-sm"
              >
                🛡️ Privasi & Keamanan (Keys + Lock + Tunnel)
              </button>
            </div>
          </div>

          <!-- App Pick Buttons -->
          <div class="flex flex-wrap gap-2.5 mb-4">
            <button
              v-for="app in apps"
              :key="app.id"
              type="button"
              :aria-pressed="isPicked(app.id) ? 'true' : 'false'"
              @click="togglePick(app.id)"
              :class="[
                'inline-flex items-center gap-2 min-h-[2.75rem] pl-2.5 pr-4 rounded-full font-semibold border transition-all duration-200 select-none active:scale-95 text-sm sm:text-base cursor-pointer',
                isPicked(app.id)
                  ? 'bg-blue border-blue text-snow shadow-sm'
                  : 'bg-snow dark:bg-slate-800 border-line dark:border-slate-700 text-ink dark:text-slate-200 hover:border-slate-400',
              ]"
            >
              <UiAppIcon :id="app.id" :band="app.band" size="xs" />
              <span>{{ app.shortName }}</span>
            </button>
          </div>

          <!-- Quick Action Buttons: Select All / Clear All -->
          <div class="flex items-center gap-3 pt-2 text-xs sm:text-sm font-semibold">
            <button
              type="button"
              @click="selectAll"
              class="text-blue dark:text-cyan hover:underline cursor-pointer"
            >
              {{ t('builder.selectAll') }}
            </button>
            <span class="text-slate-300 dark:text-slate-600">•</span>
            <button
              type="button"
              @click="clearAll"
              class="text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white hover:underline cursor-pointer"
            >
              {{ t('builder.clearAll') }}
            </button>
          </div>
        </div>

        <!-- Right: Reactive Account Passport Box with selected apps -->
        <div class="lg:col-span-5 bg-snow dark:bg-slate-900 border border-line dark:border-slate-700 rounded-3xl p-6 shadow-lift overflow-hidden" aria-live="polite">
          <UiSpectrumBar height="h-2" rounded class="mb-5" />
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-2xl font-bold text-ink dark:text-white">
              {{ t('builder.account') }}
            </h3>
            <span class="px-2.5 py-0.5 rounded-full bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 text-xs font-bold text-muted dark:text-slate-300">
              {{ picked.length }}/11
            </span>
          </div>
          <p class="text-muted dark:text-slate-400 text-sm sm:text-base mt-1 mb-5">
            {{ countText }}
          </p>

          <!-- Selected List -->
          <div class="space-y-2">
            <div
              v-for="app in apps"
              :key="app.id"
              v-show="isPicked(app.id)"
              class="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-paper/70 dark:bg-slate-800/70 border border-line/50 dark:border-slate-700/60 font-semibold text-ink dark:text-slate-200 text-sm animate-rise"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <UiAppIcon :id="app.id" :band="app.band" size="xs" />
                <span class="truncate">{{ app.name }}</span>
              </div>
              <span
                v-if="app.isLive"
                class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold uppercase shrink-0"
              >
                Live
              </span>
            </div>
          </div>

          <p v-if="picked.length === 0" class="text-sm font-semibold text-violet mt-3">
            Pilih minimal satu aplikasi.
          </p>

          <div v-if="picked.length > 0" class="mt-5">
            <UiAppButton to="/register" variant="blue" block>
              Lanjut dengan {{ picked.length }} aplikasi →
            </UiAppButton>
          </div>

          <p class="text-xs text-muted dark:text-slate-400 mt-5 pt-4 border-t border-line dark:border-slate-800">
            Tersimpan secara lokal hanya di perangkat ini.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
