<script setup lang="ts">
const faqs = [
  {
    id: 'q1',
    question: 'Apa itu Madko?',
    answer: 'Madko adalah ruang kreatif dan rumah bagi berbagai web app, utilitas praktis, game, serta eksperimen seni digital yang dirancang santai, ringan, dan langsung siap dipakai.',
    defaultOpen: true,
  },
  {
    id: 'q2',
    question: 'Aplikasi apa saja yang sudah bisa dipakai sekarang?',
    answer: 'Saat ini MadTools (https://tools.madko.id) sudah LIVE dan bisa langsung dipakai gratis untuk urusan PDF dan konversi dokumen secara lokal. Berikutnya kami sedang menyiapkan MadExtractor (Coming Soon).',
    defaultOpen: false,
  },
  {
    id: 'q3',
    question: 'Apa itu MadExtractor?',
    answer: 'MadExtractor adalah aplikasi berikutnya dari Madko untuk urusan arsip dan ekstraksi file dengan 5 fitur inti: Extract, Archive, Peek before extract, Partial extract, dan Auto delete after extract.',
    defaultOpen: false,
  },
  {
    id: 'q4',
    question: 'Apakah berkas saya aman saat memakai Madko?',
    answer: 'Aman. Kami mengutamakan pendekatan local-first—seperti di MadTools yang memproses file langsung di memori browser perangkatmu (WebAssembly), sehingga berkas tidak dikirim ke server luar.',
    defaultOpen: false,
  },
]
</script>

<template>
  <section id="faq" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left: Intro & Quick Action -->
        <div class="lg:col-span-4 lg:sticky lg:top-24">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 text-muted dark:text-slate-300 font-bold text-xs uppercase tracking-wider mb-3">
            Tanya Jawab
          </span>
          <h2 class="font-display text-3xl sm:text-4xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
            Yang sering ditanyakan.
          </h2>
          <p class="mt-3 text-muted dark:text-slate-400 text-base leading-relaxed">
            Jawaban santai tapi jelas seputar ekosistem Madko, MadTools, dan MadExtractor.
          </p>

          <div class="mt-6 p-5 rounded-3xl bg-snow dark:bg-slate-900 border border-line dark:border-slate-800 shadow-sm">
            <p class="text-sm font-bold text-ink dark:text-white">
              Mau langsung cobain sekarang?
            </p>
            <p class="text-xs text-muted dark:text-slate-400 mt-1 mb-4">
              MadTools sudah live dan bisa langsung dipakai tanpa login.
            </p>
            <a
              href="https://tools.madko.id"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center w-full gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              <span>Buka MadTools Live</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <!-- Right: Accordions -->
        <div class="lg:col-span-8 space-y-3">
          <UiAppAccordion
            v-for="faq in faqs"
            :key="faq.id"
            :id="faq.id"
            :title="faq.question"
            :defaultOpen="faq.defaultOpen"
          >
            <p>{{ faq.answer }}</p>
          </UiAppAccordion>
        </div>
      </div>
    </div>
  </section>
</template>
