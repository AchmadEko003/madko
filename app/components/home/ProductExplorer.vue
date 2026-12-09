<script setup lang="ts">
import { ref, computed } from 'vue'

const { apps } = useConstellation()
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
  <section id="produk" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Section Header -->
      <div class="mb-8">
        <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          Aplikasi & proyek dari Madko.
        </h2>
        <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
          Kami mulai dari yang paling kepake sehari-hari: MadTools yang sudah live, dan MadExtractor yang sebentar lagi menyusul.
          <NuxtLink to="/produk" class="text-blue dark:text-cyan font-bold hover:underline ml-1">
            Lihat detail aplikasi →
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
                ? 'bg-snow dark:bg-slate-800 border-line dark:border-slate-700 shadow-lift scale-[1.01]'
                : 'bg-snow/50 dark:bg-slate-900/40 border-line/60 dark:border-slate-800 hover:bg-snow dark:hover:bg-slate-800/70 opacity-85 hover:opacity-100',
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
                {{ prod.tagline }}
              </span>
            </div>
          </button>

          <!-- Growing Ecosystem Note -->
          <div class="p-4 rounded-2xl border border-dashed border-line dark:border-slate-700 bg-paper/60 dark:bg-slate-900/40 text-xs sm:text-sm text-muted dark:text-slate-400 leading-relaxed">
            <strong class="text-ink dark:text-white font-semibold block mb-1">Ruang ini terus bertumbuh</strong>
            Kami terus ngeracik hal baru di Madko—dari utilitas harian sampai proyek game dan seni yang asik. Semuanya berdiri mandiri dan langsung bisa dipakai.
          </div>
        </div>

        <!-- Right Column: Stage Mockup Preview -->
        <div class="lg:col-span-7 bg-snow dark:bg-slate-900 border border-line dark:border-slate-700 rounded-3xl shadow-lift overflow-hidden">
          <!-- Stage Top Bar -->
          <div class="p-4 sm:p-5 border-b border-line dark:border-slate-700 flex items-center gap-2 bg-paper/50 dark:bg-slate-800/50">
            <span class="w-2.5 h-2.5 rounded-full bg-cyan shrink-0"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-violet shrink-0"></span>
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
                Kunjungi Situs ↗
              </a>
              <NuxtLink
                :to="`/produk#${activeProduct}`"
                class="text-blue dark:text-cyan font-bold hover:underline"
              >
                Detail →
              </NuxtLink>
            </div>
          </div>

          <!-- Stage Body -->
          <div class="p-6 min-h-[22rem] flex flex-col justify-center">
            <!-- MadTools Mock -->
            <div v-if="activeProduct === 'tools'" class="space-y-4 animate-rise">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <h3 class="font-display text-2xl font-bold text-ink dark:text-white">Alat Dokumen di Perangkatmu.</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    Live Sekarang
                  </span>
                </div>
                <p class="text-muted dark:text-slate-400 text-sm sm:text-base">
                  Solusi praktis urusan PDF & konversi berkas. 100% lokal, cepat, dan tanpa kirim file ke server luar.
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Gabung PDF</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Satukan berkas</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Kompres PDF</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Perkecil ukuran</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Tanda Tangan</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Digital signature</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Konversi Berkas</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Word, Excel, PPT</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Form AcroForm</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Isian formulir</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 flex flex-col justify-between">
                  <span class="text-xs font-bold text-ink dark:text-white">Pisah PDF</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1">Ekstrak halaman</span>
                </div>
              </div>

              <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-muted dark:text-slate-400 flex items-center gap-1.5 font-medium">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Diproses di browser (WebAssembly)
                </span>
                <a
                  href="https://tools.madko.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink dark:bg-white text-snow dark:text-ink text-xs font-bold hover:opacity-90 transition-all active:scale-95"
                >
                  Buka tools.madko.id ↗
                </a>
              </div>
            </div>

            <!-- MadExtractor Mock -->
            <div v-else class="space-y-4 animate-rise">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <h3 class="font-display text-2xl font-bold text-ink dark:text-white">Ekstrak & Arsip File Lebih Cerdas.</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
                    Coming Soon
                  </span>
                </div>
                <p class="text-muted dark:text-slate-400 text-sm sm:text-base">
                  Bongkar atau kemas file arsip dengan kendali penuh—intip dulu isinya, ambil yang perlu saja, dan bersih otomatis setelah selesai.
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700">
                  <span class="text-xs font-bold text-ink dark:text-white block">Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">Ekstrak file arsip</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700">
                  <span class="text-xs font-bold text-ink dark:text-white block">Archive</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">Kemas jadi arsip</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700">
                  <span class="text-xs font-bold text-ink dark:text-white block">Peek Before Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">Intip isi arsip dulu</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700">
                  <span class="text-xs font-bold text-ink dark:text-white block">Partial Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">Ambil file tertentu saja</span>
                </div>
                <div class="p-3 rounded-2xl bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 sm:col-span-2">
                  <span class="text-xs font-bold text-violet dark:text-violet-300 block">Auto Delete After Extract</span>
                  <span class="text-[11px] text-muted dark:text-slate-400 mt-1 block">Hapus arsip otomatis setelah ekstrak selesai</span>
                </div>
              </div>

              <div class="p-4 rounded-2xl bg-violet/5 dark:bg-violet/10 border border-violet/20 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-muted dark:text-slate-300">
                  Sedang dalam tahap pengembangan untuk Madko.
                </span>
                <NuxtLink
                  to="/produk#extractor"
                  class="text-xs font-bold text-violet dark:text-violet-300 hover:underline"
                >
                  Intip rencananya →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
