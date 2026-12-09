<script setup lang="ts">
</script>

<template>
  <footer class="pt-14 pb-16 border-t border-line dark:border-slate-800 text-muted dark:text-slate-400 bg-paper/40 dark:bg-slate-950">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        <!-- Col 1: Brand & Spectrum -->
        <div class="lg:col-span-4 space-y-3">
          <div class="inline-flex items-center gap-2.5">
            <UiAppBrandMark size="sm" />
            <h2 class="text-ink dark:text-white font-bold tracking-[0.14em] text-base">MADKO</h2>
          </div>
          <p class="max-w-sm text-sm leading-relaxed text-muted dark:text-slate-400">
            Rumah untuk berbagai aplikasi. Dibuat simpel, ringan, dan bebas ribet.
          </p>
          <UiSpectrumBar height="h-1.5" rounded class="max-w-[7rem] pt-1" />
        </div>

        <!-- Col 2: Aplikasi -->
        <div class="lg:col-span-3 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            Aplikasi
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <a
                href="https://tools.madko.id"
                target="_blank"
                rel="noopener noreferrer"
                class="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold inline-flex items-center gap-1"
              >
                MadTools (Live) ↗
              </a>
            </li>
            <li>
              <NuxtLink to="/produk#extractor" class="hover:text-ink dark:hover:text-white transition-colors inline-flex items-center gap-1.5">
                <span>MadExtractor</span>
                <span class="px-1.5 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-[10px] font-bold">Coming Soon</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 3: Navigasi -->
        <div class="lg:col-span-2 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            Navigasi
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/#produk" class="hover:text-ink dark:hover:text-white transition-colors">Aplikasi</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/#faq" class="hover:text-ink dark:hover:text-white transition-colors">Tanya Jawab</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/produk" class="hover:text-ink dark:hover:text-white transition-colors">Detail Produk</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 4: Legal -->
        <div class="lg:col-span-3 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            Legal
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/terms" class="hover:text-ink dark:hover:text-white transition-colors">Ketentuan Layanan (ToS)</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/privacy" class="hover:text-ink dark:hover:text-white transition-colors">Kebijakan Privasi</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms?app=tools" class="hover:text-ink dark:hover:text-white transition-colors">ToS & Privasi MadTools</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-6 border-t border-line/60 dark:border-slate-800 text-xs sm:text-sm text-muted dark:text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
        <span>© 2026 Madko. Ruang aplikasi, game, & eksperimen digital.</span>
        <div class="flex items-center gap-4">
          <NuxtLink to="/terms" class="hover:text-ink dark:hover:text-white transition-colors">Ketentuan Layanan</NuxtLink>
          <NuxtLink to="/privacy" class="hover:text-ink dark:hover:text-white transition-colors">Kebijakan Privasi</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
