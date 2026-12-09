<script setup lang="ts">
const { apps } = useConstellation()
</script>

<template>
  <section id="ekosistem" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Section Header -->
      <div class="mb-8 sm:mb-10">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue/10 dark:bg-blue/20 text-blue dark:text-cyan font-bold text-xs uppercase tracking-wider mb-3">
          Kenapa Satu Payung?
        </span>
        <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          Satu payung, banyak aplikasi praktis.
        </h2>
        <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-2xl">
          Daripada buka banyak situs random yang penuh iklan, Madko mengumpulkan alat kerja yang ringan dan rapi di satu tempat.
        </p>
      </div>

      <!-- Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Bento 1: Satu Payung, Banyak Solusi -->
        <div class="lg:col-span-7 bg-snow dark:bg-ink-surface border border-line dark:border-ink-border rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light">
                <UiAppBrandMark size="sm" />
                <span class="font-bold text-sm text-ink dark:text-white">madko.id</span>
                <span class="px-2 py-0.5 rounded-full bg-blue/10 text-blue dark:text-cyan text-[10px] font-extrabold uppercase">
                  Umbrella Hub
                </span>
              </div>
              <span class="text-xs font-semibold text-muted dark:text-slate-400">
                Langsung buka, langsung pakai
              </span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-white">
              Satu payung, banyak solusi
            </h3>
            <p class="mt-1.5 text-sm sm:text-base text-muted dark:text-slate-400">
              Setiap aplikasi berdiri mandiri untuk satu tugas spesifik, dengan kualitas, gaya santai, dan standar privasi yang sama.
            </p>
          </div>

          <!-- Apps under the Umbrella -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <div
              v-for="app in apps"
              :key="app.id"
              :class="[
                'p-3.5 rounded-2xl border',
                app.isLive
                  ? 'bg-blue/10 dark:bg-blue/10 border-blue/25'
                  : 'bg-violet/10 dark:bg-violet/10 border-violet/25',
              ]"
            >
              <div class="flex items-center justify-between gap-2 mb-2.5">
                <span
                  :class="[
                    'text-[10px] font-extrabold uppercase tracking-wider',
                    app.isLive ? 'text-emerald-700 dark:text-emerald-300' : 'text-violet dark:text-violet-300',
                  ]"
                >
                  {{ app.isLive ? 'Live' : 'Coming Soon' }}
                </span>
              </div>
              <div class="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-snow dark:bg-ink-elevated border border-line/60 dark:border-ink-light text-xs font-bold text-ink dark:text-slate-200 w-full">
                <UiAppIcon :id="app.id" :band="app.band" size="xs" />
                <span class="truncate">{{ app.name }}</span>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-cyan/10 dark:bg-cyan/5 border border-dashed border-cyan/40 flex flex-col justify-between">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-cyan-ink dark:text-cyan block mb-2">
                Berikutnya
              </span>
              <span class="text-xs font-semibold text-ink dark:text-slate-200">
                Apps baru menyusul bertahap...
              </span>
            </div>
          </div>
        </div>

        <!-- Bento 2: Comparison Card (Ink Tone) -->
        <UiAppCard tone="ink" class="lg:col-span-5 shadow-lift flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan block mb-2">
              Perbandingan Santai
            </span>
            <h3 class="font-display text-2xl font-bold text-snow mb-5">
              Situs utilitas random vs payung Madko
            </h3>

            <div class="space-y-4">
              <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Kalau buka situs random
                </span>
                <ul class="space-y-1.5 text-sm text-slate-300">
                  <li>✕ Banyak iklan & pop-up mengganggu</li>
                  <li>✕ Sering dipaksa login dulu sebelum download</li>
                  <li>✕ Berkas diunggah ke server yang tidak dikenal</li>
                </ul>
              </div>

              <div class="p-4 rounded-2xl bg-blue/20 border border-cyan/30">
                <span class="text-xs font-bold text-cyan uppercase tracking-wider block mb-2">
                  Pakai payung Madko
                </span>
                <ul class="space-y-1.5 text-sm text-snow font-medium">
                  <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan"></span>
                    Bersih, ringan, dan bebas iklan ribet
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-blue"></span>
                    Praktis, cepat, dan mudah digunakan
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-violet"></span>
                    Menghormati privasi & transparan
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </UiAppCard>

        <!-- Bento 3: Simple 3-step Flow -->
        <div class="lg:col-span-6 bg-snow dark:bg-ink-surface border border-line dark:border-ink-border rounded-3xl p-6 sm:p-7 shadow-sm">
          <h3 class="font-display text-xl sm:text-2xl font-bold text-ink dark:text-white">
            Langsung pakai, tanpa ribet
          </h3>
          <p class="mt-1 text-sm text-muted dark:text-slate-400 mb-5">
            Nggak perlu instalasi atau setup panjang—cukup buka dari browser.
          </p>

          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-paper dark:bg-ink-elevated/70 border border-line/70 dark:border-ink-light text-xs sm:text-sm font-semibold">
              <span class="px-2.5 py-1 rounded-xl bg-cyan/20 text-cyan-ink dark:text-cyan">1. Buka browser</span>
              <span class="text-muted">→</span>
              <span class="px-2.5 py-1 rounded-xl bg-blue/15 text-blue dark:text-blue-300">2. Pilih aplikasi</span>
              <span class="text-muted">→</span>
              <span class="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">3. Langsung beres</span>
            </div>

            <div class="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-paper dark:bg-ink-elevated/70 border border-line/70 dark:border-ink-light text-xs sm:text-sm font-semibold">
              <span class="px-2.5 py-1 rounded-xl bg-blue/15 text-blue dark:text-blue-300">Cepat & efisien</span>
              <span class="text-muted">•</span>
              <span class="px-2.5 py-1 rounded-xl bg-violet/15 text-violet dark:text-violet-300">Hormat pada privasi</span>
              <span class="text-xs text-muted dark:text-slate-400 ml-auto hidden sm:inline">Cepat & aman</span>
            </div>
          </div>
        </div>

        <!-- Bento 4: Dibangun satu per satu -->
        <div class="lg:col-span-6 bg-snow dark:bg-ink-surface border border-line dark:border-ink-border rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-ink dark:text-white">
              Dibangun satu per satu, fokus yang kepake
            </h3>
            <p class="mt-1.5 text-sm sm:text-base text-muted dark:text-slate-400 leading-relaxed">
              Kami nggak terburu-buru bikin banyak fitur setengah jadi. MadTools sudah siap dipakai hari ini, disusul MadExtractor dan aplikasi utilitas berikutnya.
            </p>
          </div>

          <div class="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-line/60 dark:border-ink-border text-center">
            <div>
              <span class="font-display text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 block">1 Live</span>
              <span class="text-xs text-muted dark:text-slate-400">MadTools</span>
            </div>
            <div>
              <span class="font-display text-xl sm:text-2xl font-extrabold text-violet dark:text-violet-300 block">1 Segera</span>
              <span class="text-xs text-muted dark:text-slate-400">MadExtractor</span>
            </div>
            <div>
              <span class="font-display text-xl sm:text-2xl font-extrabold text-blue dark:text-cyan block">100%</span>
              <span class="text-xs text-muted dark:text-slate-400">Hormati Privasi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
