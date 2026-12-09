<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface ProductDetail {
  id: string
  name: string
  group: 'Dokumen' | 'Arsip & Ekstraksi'
  band: 'cyan' | 'blue' | 'violet'
  tagline: string
  facts: string[]
  isLive?: boolean
  url?: string
}

const products: ProductDetail[] = [
  {
    id: 'tools',
    name: 'MadTools',
    group: 'Dokumen',
    band: 'blue',
    isLive: true,
    url: 'https://tools.madko.id',
    tagline: 'Alat PDF & konversi dokumen 100% lokal. Berkas diproses langsung di browser dengan WebAssembly, tanpa diunggah ke server.',
    facts: [
      'Gabung, pisah, dan kompres PDF langsung di memori perangkat.',
      'Tanda tangan digital dan editor form AcroForm.',
      'Konversi dua arah PDF dengan Word (DOCX), Excel (XLSX), PPT, dan gambar.',
      '100% privasi: berkas tidak pernah dikirim ke server luar atau disimpan di cloud.',
    ],
  },
  {
    id: 'extractor',
    name: 'MadExtractor',
    group: 'Arsip & Ekstraksi',
    band: 'violet',
    isLive: false,
    tagline: 'Alat arsip & ekstraksi file yang praktis: intip isi sebelum ekstrak, ambil sebagian, dan bersih otomatis setelah selesai.',
    facts: [
      'Extract & Archive: ekstrak isi arsip maupun kemas file menjadi arsip rapi.',
      'Peek before extract: intip daftar isi di dalam arsip sebelum mengekstraknya.',
      'Partial extract: pilih dan ekstrak file tertentu saja tanpa membongkar semuanya.',
      'Auto delete after extract: hapus arsip sumber otomatis setelah ekstrak selesai.',
    ],
  },
]

const searchQuery = ref('')
const activeHash = ref<string>('tools')

const filteredProducts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return products
  return products.filter((p) => {
    return (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.group.toLowerCase().includes(q) ||
      p.facts.some((f) => f.toLowerCase().includes(q))
    )
  })
})

function updateHash() {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace('#', '')
    if (hash) {
      activeHash.value = hash
    }
  }
}

function scrollToProduct(id: string) {
  activeHash.value = id
  if (typeof document !== 'undefined') {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}

onMounted(() => {
  updateHash()
  window.addEventListener('hashchange', updateHash)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', updateHash)
})

useSeoMeta({
  title: 'Detail produk — MADKO',
  description: 'Penjelasan tiap aplikasi dan proyek dari Madko: MadTools (Live) dan MadExtractor (Coming Soon).',
})
</script>

<template>
  <main id="isi" class="py-8 sm:py-12">
    <!-- Intro Header -->
    <div class="max-w-container mx-auto px-4 sm:px-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div class="md:col-span-8">
          <p class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-muted dark:text-slate-400 mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
            Katalog Ekosistem
          </p>
          <h1 class="font-display text-3xl sm:text-5xl lg:text-6xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
            Aplikasi & proyek dari Madko.
          </h1>
          <p class="mt-3 text-muted dark:text-slate-300 text-base sm:text-lg max-w-2xl">
            Mulai dari MadTools yang sudah live, disusul MadExtractor yang sebentar lagi hadir. Semuanya dirancang ringan, santai, dan langsung siap dipakai.
          </p>
        </div>

        <!-- Realtime Search Filter Input -->
        <div class="md:col-span-4">
          <div class="relative">
            <input
              type="search"
              v-model="searchQuery"
              placeholder="Cari fitur / aplikasi..."
              class="w-full min-h-[3rem] rounded-2xl border border-line dark:border-slate-700 px-4 pl-10 bg-snow dark:bg-slate-800 text-ink dark:text-white font-medium text-sm focus:outline-none focus:border-blue focus:ring-4 focus:ring-blue/15"
            />
            <svg
              class="w-4 h-4 text-muted dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky Jump Navigation -->
    <div class="sticky top-[4.25rem] z-30 bg-paper/95 dark:bg-slate-900/95 backdrop-blur-md border-y border-line/60 dark:border-slate-800 py-3 mb-8 shadow-xs">
      <div class="max-w-container mx-auto px-4 sm:px-6">
        <nav class="flex gap-2 overflow-x-auto pb-1 scrollbar-none" aria-label="Langsung ke produk">
          <button
            v-for="p in products"
            :key="p.id"
            type="button"
            @click="scrollToProduct(p.id)"
            :class="[
              'shrink-0 min-h-[2.5rem] px-3.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 cursor-pointer select-none',
              activeHash === p.id
                ? 'bg-ink text-snow shadow-sm'
                : 'bg-transparent text-muted hover:text-ink hover:bg-slate-200/50',
            ]"
          >
            {{ p.name.replace('Madko ', '') }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Products Cards List -->
    <div class="max-w-container mx-auto px-4 sm:px-6 space-y-6">
      <div v-if="filteredProducts.length === 0" class="text-center py-16 bg-snow rounded-3xl border border-line">
        <p class="text-muted text-base">Tidak ada produk yang cocok dengan pencarian "<strong>{{ searchQuery }}</strong>".</p>
        <button
          type="button"
          @click="searchQuery = ''"
          class="mt-3 text-sm text-blue font-semibold hover:underline"
        >
          Bersihkan pencarian
        </button>
      </div>

      <article
        v-for="prod in filteredProducts"
        :key="prod.id"
        :id="prod.id"
        :class="[
          'scroll-mt-32 rounded-3xl p-6 sm:p-8 bg-snow dark:bg-slate-800 border transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start',
          prod.band === 'cyan' ? 'border-t-[6px] border-t-cyan' : prod.band === 'violet' ? 'border-t-[6px] border-t-violet' : 'border-t-[6px] border-t-blue',
          activeHash === prod.id ? 'border-line dark:border-slate-700 shadow-glow' : 'border-line dark:border-slate-700 shadow-sm',
        ]"
      >
        <!-- Product Details -->
        <div class="lg:col-span-12">
          <div class="flex items-center gap-2 mb-1">
            <p class="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-muted dark:text-slate-400">
              <span
                :class="[
                  'w-2 h-2 rounded-full',
                  prod.band === 'cyan' ? 'bg-cyan' : prod.band === 'violet' ? 'bg-violet' : 'bg-blue',
                ]"
              ></span>
              {{ prod.group }}
            </p>
            <span
              v-if="prod.isLive"
              class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider"
            >
              🟢 Live Sekarang
            </span>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="font-display text-2xl sm:text-3xl text-ink dark:text-white font-bold">
              {{ prod.name }}
            </h2>

            <a
              v-if="prod.url"
              :href="prod.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-ink dark:bg-white text-snow dark:text-ink text-xs font-bold hover:opacity-90 transition-all active:scale-95 shadow-sm"
            >
              Buka Layanan ↗
            </a>
          </div>

          <p class="mt-2 text-muted dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            {{ prod.tagline }}
          </p>

          <ul class="mt-5 space-y-2.5 text-sm sm:text-base text-ink dark:text-slate-200">
            <li
              v-for="(fact, fIdx) in prod.facts"
              :key="fIdx"
              :class="[
                'pl-3 border-l-2',
                prod.band === 'cyan' ? 'border-l-cyan' : prod.band === 'violet' ? 'border-l-violet' : 'border-l-blue',
              ]"
            >
              {{ fact }}
            </li>
          </ul>
        </div>
      </article>
    </div>
  </main>
</template>
