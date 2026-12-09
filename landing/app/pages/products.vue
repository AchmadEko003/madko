<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const { currentLocale, t } = useLanguage()

interface ProductDetail {
  id: string
  name: string
  group: string
  band: 'cyan' | 'blue' | 'violet'
  tagline: string
  facts: string[]
  isLive?: boolean
  url?: string
}

const products = computed<ProductDetail[]>(() => {
  const isEn = currentLocale.value === 'en'
  return [
    {
      id: 'tools',
      name: 'MadTools',
      group: t('apps.tools.group'),
      band: 'blue',
      isLive: true,
      url: 'https://tools.madko.id',
      tagline: isEn
        ? '100% local PDF tools & document conversion. Files are processed directly in your browser using WebAssembly, with zero server uploads.'
        : 'Alat PDF & konversi dokumen 100% lokal. Berkas diproses langsung di browser dengan WebAssembly, tanpa diunggah ke server.',
      facts: isEn
        ? [
            'Merge, split, and compress PDFs directly in device memory.',
            'Digital signatures and AcroForm form editor.',
            'Two-way conversion between PDF and Word (DOCX), Excel (XLSX), PPT, and images.',
            '100% private: files are never sent to external servers or stored in the cloud.',
          ]
        : [
            'Gabung, pisah, dan kompres PDF langsung di memori perangkat.',
            'Tanda tangan digital dan editor form AcroForm.',
            'Konversi dua arah PDF dengan Word (DOCX), Excel (XLSX), PPT, dan gambar.',
            '100% privasi: berkas tidak pernah dikirim ke server luar atau disimpan di cloud.',
          ],
    },
    {
      id: 'extractor',
      name: 'MadExtractor',
      group: t('apps.extractor.group'),
      band: 'violet',
      isLive: false,
      tagline: isEn
        ? 'Practical archive & file extraction tool: peek inside before extracting, extract partially, and clean up automatically once done.'
        : 'Alat arsip & ekstraksi file yang praktis: intip isi sebelum ekstrak, ambil sebagian, dan bersih otomatis setelah selesai.',
      facts: isEn
        ? [
            'Extract & Archive: unpack archive contents or bundle files into a neat archive.',
            'Peek before extract: preview the contents of an archive before extracting.',
            'Partial extract: pick and extract only specific files without unpacking everything.',
            'Auto delete after extract: automatically delete the source archive once extraction finishes.',
          ]
        : [
            'Extract & Archive: ekstrak isi arsip maupun kemas file menjadi arsip rapi.',
            'Peek before extract: intip daftar isi di dalam arsip sebelum mengekstraknya.',
            'Partial extract: pilih dan ekstrak file tertentu saja tanpa membongkar semuanya.',
            'Auto delete after extract: hapus arsip sumber otomatis setelah ekstrak selesai.',
          ],
    },
  ]
})

const activeHash = ref<string>('tools')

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

const seoTitle = () =>
  currentLocale.value === 'en'
    ? 'Products & Apps Catalog — MADKO'
    : 'Katalog Aplikasi & Proyek — MADKO'

const seoDesc = () =>
  currentLocale.value === 'en'
    ? 'Explore Madko apps and projects: MadTools for 100% local browser PDF & document tools (Live) and MadExtractor for smart archive extraction (Coming Soon).'
    : 'Jelajahi aplikasi dan proyek dari Madko: MadTools untuk olah PDF & konversi dokumen 100% lokal di browser (Live) dan MadExtractor (Coming Soon).'

useSeoMeta({
  title: seoTitle,
  description: seoDesc,
  ogTitle: seoTitle,
  ogDescription: seoDesc,
  ogUrl: 'https://madko.id/products',
  ogLocale: () => (currentLocale.value === 'en' ? 'en_US' : 'id_ID'),
  twitterTitle: seoTitle,
  twitterDescription: seoDesc,
})

useHead({
  link: [{ rel: 'canonical', href: 'https://madko.id/products' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Katalog Aplikasi & Proyek — MADKO',
        url: 'https://madko.id/products',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'MadTools',
              url: 'https://tools.madko.id',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'MadExtractor',
              url: 'https://madko.id/products#extractor',
            },
          ],
        },
      }),
    },
  ],
})
</script>

<template>
  <main id="content" class="py-8 sm:py-12">
    <!-- Intro Header -->
    <div class="max-w-container mx-auto px-4 sm:px-6 mb-6">
      <div class="max-w-3xl">
        <p class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-muted dark:text-slate-400 mb-2">
          <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
          {{ t('produk.kicker') }}
        </p>
        <h1 class="font-display text-3xl sm:text-5xl lg:text-6xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          {{ t('produk.title') }}
        </h1>
        <p class="mt-3 text-muted dark:text-slate-300 text-base sm:text-lg max-w-2xl">
          {{ t('produk.desc') }}
        </p>
      </div>
    </div>

    <!-- Sticky Jump Navigation -->
    <div class="sticky top-[4rem] sm:top-[4.25rem] z-30 bg-paper/95 dark:bg-ink-surface/95 backdrop-blur-md border-y border-line/60 dark:border-ink-border py-3 mb-8 shadow-xs">
      <div class="max-w-container mx-auto px-4 sm:px-6">
        <nav class="flex gap-2 overflow-x-auto pb-1 scrollbar-none" :aria-label="t('produk.jumpAria')">
          <button
            v-for="p in products"
            :key="p.id"
            type="button"
            @click="scrollToProduct(p.id)"
            :class="[
              'shrink-0 min-h-[2.5rem] px-3.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 cursor-pointer select-none',
              activeHash === p.id
                ? 'bg-ink dark:bg-white text-snow dark:text-ink shadow-sm'
                : 'bg-transparent text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-ink-elevated',
            ]"
          >
            {{ p.name.replace('Madko ', '') }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Products Cards List -->
    <div class="max-w-container mx-auto px-4 sm:px-6 space-y-6">
      <article
        v-for="prod in products"
        :key="prod.id"
        :id="prod.id"
        :class="[
          'scroll-mt-32 rounded-3xl p-6 sm:p-8 bg-snow dark:bg-ink-elevated border transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start',
          prod.band === 'cyan' ? 'border-t-[6px] border-t-cyan' : prod.band === 'violet' ? 'border-t-[6px] border-t-violet' : 'border-t-[6px] border-t-blue',
          activeHash === prod.id ? 'border-line dark:border-ink-light shadow-glow' : 'border-line dark:border-ink-light shadow-sm',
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
              🟢 {{ t('produk.liveBadge') }}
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
              {{ t('produk.openApp') }} ↗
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
