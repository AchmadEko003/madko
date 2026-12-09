<script setup lang="ts">
</script>

<template>
  <section class="pb-16 sm:pb-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="relative overflow-hidden bg-snow dark:bg-slate-900 border border-line dark:border-slate-800 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-lift grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <!-- Subtle ambient palette glows -->
        <div class="absolute -top-16 -right-16 w-64 h-64 bg-cyan/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-16 left-1/3 w-64 h-64 bg-violet/10 rounded-full blur-3xl pointer-events-none"></div>

        <div class="md:col-span-8 relative z-10">
          <UiSpectrumBar height="h-2.5" rounded class="max-w-[8rem] mb-4" />
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
            Mulai santai dari satu aplikasi dulu.
          </h2>
          <p class="mt-3 text-muted dark:text-slate-300 text-base sm:text-lg max-w-xl">
            Langsung cobain MadTools buat urusan PDF dan dokumen hari ini—tanpa login, gratis, dan 100% lokal di browser.
          </p>
        </div>

        <div class="md:col-span-4 relative z-10 flex flex-col sm:flex-row md:flex-col gap-3 justify-start md:justify-center">
          <a
            href="https://tools.madko.id"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-6 rounded-full font-bold text-base bg-blue text-snow hover:bg-blue-hover shadow-glow transition-all select-none active:scale-[0.96]"
          >
            <span>Buka MadTools Live</span>
            <span>↗</span>
          </a>
          <UiAppButton to="/produk" variant="ghost" size="lg">
            Lihat Detail Aplikasi
          </UiAppButton>
        </div>
      </div>
    </div>
  </section>
</template>
