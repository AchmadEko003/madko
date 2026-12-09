<script setup lang="ts">
const principles = [
  {
    id: 'no-login',
    title: 'Praktis & mudah diakses',
    desc: 'Dirancang untuk memudahkan pengguna—buka aplikasinya dari browser dan langsung selesaikan urusanmu tanpa proses yang berbelit.',
    color: 'cyan' as const,
  },
  {
    id: 'privacy',
    title: 'Menghormati privasi',
    desc: 'Kami berupaya menjaga keamanan dan privasi datamu, tanpa pelacakan iklan yang mengganggu dan dengan cara kerja yang transparan.',
    color: 'blue' as const,
  },
  {
    id: 'simple',
    title: 'Ringan & tanpa ribet',
    desc: 'Antarmuka yang santai, bersih dari iklan mengganggu, dan langsung ke inti pekerjaanmu.',
    color: 'violet' as const,
  },
  {
    id: 'growing',
    title: 'Terus bertumbuh bareng user',
    desc: 'Dimulai dari MadTools yang sudah live, lanjut ke MadExtractor, lalu aplikasi praktis lainnya sesuai kebutuhan nyata.',
    color: 'ink' as const,
  },
]
</script>

<template>
  <section id="principles" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="mb-8">
        <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          Lebih mudah karena satu tempat.
        </h2>
        <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
          Cara pakainya yang santai dan masuk akal. Bukan janji teknis yang muluk-muluk.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <UiAppCard
          v-for="p in principles"
          :key="p.id"
          :borderTopColor="p.color"
          hoverable
        >
          <div class="flex items-start gap-4">
            <span
              :class="[
                'w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5',
                p.color === 'cyan'
                  ? 'bg-cyan/20 text-cyan-ink dark:text-cyan'
                  : p.color === 'blue'
                    ? 'bg-blue/15 text-blue dark:text-blue-300'
                    : p.color === 'violet'
                      ? 'bg-violet/15 text-violet dark:text-violet-300'
                      : 'bg-ink/10 dark:bg-white/10 text-ink dark:text-white',
              ]"
            >
              <svg v-if="p.id === 'no-login'" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <svg v-else-if="p.id === 'privacy'" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <svg v-else-if="p.id === 'simple'" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
              </svg>
              <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </span>
            <div>
              <h3 class="font-bold text-xl text-ink dark:text-white mb-1.5">
                {{ p.title }}
              </h3>
              <p class="text-muted dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                {{ p.desc }}
              </p>
            </div>
          </div>
        </UiAppCard>
      </div>
    </div>
  </section>
</template>
