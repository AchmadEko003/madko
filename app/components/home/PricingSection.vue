<script setup lang="ts">
import { ref, computed } from 'vue'

const emit = defineEmits<{
  (e: 'openBusinessDialog'): void
}>()

const billingCycle = ref<'month' | 'year'>('year')
const teamSize = ref<number>(10)

function setCycle(cycle: 'month' | 'year') {
  billingCycle.value = cycle
}

const perUserPrice = computed(() => (billingCycle.value === 'year' ? 207500 : 249000))
const totalMadkoCost = computed(() => teamSize.value * perUserPrice.value)
const separateToolsCost = computed(() => teamSize.value * 650000) // approx Rp650k/user/mo for 10 separate tools
const monthlySavings = computed(() => separateToolsCost.value - totalMadkoCost.value)
const savingsPercent = computed(() => Math.round((monthlySavings.value / separateToolsCost.value) * 100))

function formatRupiah(num: number) {
  return 'Rp' + num.toLocaleString('id-ID')
}
</script>

<template>
  <section id="harga" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <!-- Section Header -->
      <div class="mb-8">
        <h2 class="font-display text-3xl sm:text-5xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
          Harga yang satu, seperti akunnya.
        </h2>
        <p class="mt-2 text-muted dark:text-slate-400 text-base sm:text-lg max-w-xl">
          Tahunan setara dua bulan gratis. Satu harga transparan untuk seluruh kebutuhan Anda.
        </p>
      </div>

      <!-- Billing Cycle Toggle (Bulanan / Tahunan) -->
      <div class="flex justify-start mb-8">
        <div
          class="relative grid grid-cols-2 min-w-[17rem] p-1 rounded-full bg-snow dark:bg-slate-800 border border-line dark:border-slate-700 shadow-sm"
          role="radiogroup"
          aria-label="Siklus tagihan"
        >
          <!-- Sliding pill background -->
          <span
            aria-hidden="true"
            :class="[
              'absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-full bg-ink dark:bg-white transition-transform duration-200',
              billingCycle === 'month' ? 'left-1 translate-x-0' : 'left-1 translate-x-full',
            ]"
          ></span>

          <button
            type="button"
            role="radio"
            :aria-checked="billingCycle === 'month' ? 'true' : 'false'"
            @click="setCycle('month')"
            :class="[
              'relative z-10 min-h-[2.6rem] font-bold text-sm transition-colors cursor-pointer rounded-full flex items-center justify-center',
              billingCycle === 'month' ? 'text-snow dark:text-ink' : 'text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white',
            ]"
          >
            Bulanan
          </button>
          <button
            type="button"
            role="radio"
            :aria-checked="billingCycle === 'year' ? 'true' : 'false'"
            @click="setCycle('year')"
            :class="[
              'relative z-10 min-h-[2.6rem] font-bold text-sm transition-colors cursor-pointer rounded-full flex items-center justify-center',
              billingCycle === 'year' ? 'text-snow dark:text-ink' : 'text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white',
            ]"
          >
            Tahunan
          </button>
        </div>
      </div>

      <!-- Pricing Plans Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        <!-- Plan: Awal -->
        <div class="flex flex-col justify-between rounded-3xl p-6 bg-snow dark:bg-slate-900 border border-line dark:border-slate-800 shadow-sm hover:shadow-lift transition-all duration-200">
          <div>
            <header class="space-y-1 mb-4">
              <h3 class="font-bold text-xl text-ink dark:text-white">Awal</h3>
              <p class="text-xs sm:text-sm text-muted dark:text-slate-400 min-h-[2.5em]">
                Cukup untuk mulai dari surat, kalender, dan MadTools.
              </p>
              <p class="font-display text-3xl font-bold text-ink dark:text-white pt-2">
                Rp0
              </p>
              <p class="text-xs text-muted dark:text-slate-400">
                Selamanya
              </p>
            </header>

            <ul class="space-y-2 text-sm text-muted dark:text-slate-300 py-4 border-t border-line/60 dark:border-slate-700/60">
              <li class="flex items-center gap-2">✓ Mail dan Calendar</li>
              <li class="flex items-center gap-2">✓ Drive 1 GB</li>
              <li class="flex items-center gap-2">✓ Keys untuk 2 entri</li>
              <li class="flex items-center gap-2">✓ Cukup untuk sehari-hari</li>
            </ul>
          </div>

          <UiAppButton to="/register" variant="ghost" block class="mt-4">
            Pakai Awal
          </UiAppButton>
        </div>

        <!-- Plan: Plus -->
        <div class="flex flex-col justify-between rounded-3xl p-6 bg-blue text-snow shadow-lift transition-all duration-200 relative ring-2 ring-blue/80">
          <span class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-cyan text-cyan-ink text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
            Paling Populer
          </span>
          <div>
            <header class="space-y-1 mb-4">
              <h3 class="font-bold text-xl text-snow">Plus</h3>
              <p class="text-xs sm:text-sm text-blue-100 min-h-[2.5em]">
                Seluruh konstelasi, untuk satu orang.
              </p>
              <p class="font-display text-3xl font-normal text-snow pt-2">
                {{ billingCycle === 'year' ? 'Rp65.833' : 'Rp79.000' }}
              </p>
              <p class="text-xs text-blue-100">
                {{ billingCycle === 'year' ? 'per bulan, ditagih Rp790.000' : 'per bulan' }}
              </p>
            </header>

            <ul class="space-y-2 text-sm text-blue-50 py-4 border-t border-white/20">
              <li class="flex items-center gap-2">✓ Semua aplikasi personal</li>
              <li class="flex items-center gap-2">✓ Drive 500 GB</li>
              <li class="flex items-center gap-2">✓ Tunnel tanpa kuota harian</li>
              <li class="flex items-center gap-2">✓ Keys tanpa batas</li>
            </ul>
          </div>

          <UiAppButton to="/register" variant="cyan" block class="mt-4">
            Pilih Plus
          </UiAppButton>
        </div>

        <!-- Plan: Keluarga -->
        <div class="flex flex-col justify-between rounded-3xl p-6 bg-violet text-snow shadow-lift transition-all duration-200">
          <div>
            <header class="space-y-1 mb-4">
              <h3 class="font-bold text-xl text-snow">Keluarga</h3>
              <p class="text-xs sm:text-sm text-violet-100 min-h-[2.5em]">
                Enam orang, satu langganan, cara pakai yang sama.
              </p>
              <p class="font-display text-3xl font-normal text-snow pt-2">
                {{ billingCycle === 'year' ? 'Rp124.167' : 'Rp149.000' }}
              </p>
              <p class="text-xs text-violet-100">
                {{ billingCycle === 'year' ? 'per bulan, ditagih Rp1.490.000' : 'per bulan' }}
              </p>
            </header>

            <ul class="space-y-2 text-sm text-violet-50 py-4 border-t border-white/20">
              <li class="flex items-center gap-2">✓ 6 akun</li>
              <li class="flex items-center gap-2">✓ Drive 3 TB</li>
              <li class="flex items-center gap-2">✓ Folder keluarga</li>
              <li class="flex items-center gap-2">✓ Mind bisa dimatikan per akun</li>
            </ul>
          </div>

          <UiAppButton to="/register" variant="cyan" block class="mt-4">
            Pilih Keluarga
          </UiAppButton>
        </div>

        <!-- Plan: Bisnis -->
        <div class="flex flex-col justify-between rounded-3xl p-6 bg-ink text-snow shadow-lift transition-all duration-200">
          <div>
            <header class="space-y-1 mb-4">
              <h3 class="font-bold text-xl text-snow">Bisnis</h3>
              <p class="text-xs sm:text-sm text-slate-300 min-h-[2.5em]">
                Satu alat untuk seluruh tim, bukan sepuluh langganan.
              </p>
              <p class="font-display text-3xl font-normal text-snow pt-2">
                {{ billingCycle === 'year' ? 'Rp207.500' : 'Rp249.000' }}
              </p>
              <p class="text-xs text-slate-300">
                per pengguna / bulan
              </p>
            </header>

            <ul class="space-y-2 text-sm text-slate-300 py-4 border-t border-white/20">
              <li class="flex items-center gap-2">✓ Ruang admin</li>
              <li class="flex items-center gap-2">✓ Riwayat berbagi</li>
              <li class="flex items-center gap-2">✓ Drive tim</li>
              <li class="flex items-center gap-2">✓ Kebijakan akses</li>
            </ul>
          </div>

          <UiAppButton variant="cyan" block class="mt-4" @click="emit('openBusinessDialog')">
            Bicara dengan kami
          </UiAppButton>
        </div>
      </div>

      <!-- Interactive Team Savings Calculator -->
      <div class="mt-12 p-6 sm:p-8 rounded-3xl bg-snow dark:bg-slate-900 border border-line dark:border-slate-800 shadow-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-4">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue/10 dark:bg-blue/20 text-blue dark:text-cyan font-bold text-xs uppercase tracking-wider">
              Kalkulator Hemat Ekosistem
            </span>
            <h3 class="font-display text-2xl sm:text-3xl text-ink dark:text-white font-semibold">
              Bandingkan biaya untuk tim Anda
            </h3>
            <p class="text-sm text-muted dark:text-slate-400 leading-relaxed">
              Alih-alih membayar 10 aplikasi SaaS terpisah (Email + Cloud Drive + Kalender + Zoom + Password Manager + VPN + Docs), Madko menyatukan semuanya dalam 1 langganan efisien.
            </p>

            <div class="pt-2">
              <div class="flex justify-between items-center mb-2">
                <label for="team-slider" class="text-sm font-bold text-ink dark:text-white">
                  Jumlah Anggota Tim: <span class="text-blue dark:text-cyan text-base">{{ teamSize }} orang</span>
                </label>
              </div>
              <input
                id="team-slider"
                type="range"
                v-model.number="teamSize"
                min="3"
                max="100"
                step="1"
                class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue"
              />
              <div class="flex justify-between text-xs text-muted dark:text-slate-400 mt-1">
                <span>3 orang</span>
                <span>50 orang</span>
                <span>100 orang</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-paper dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-line dark:border-slate-700">
            <div class="space-y-1">
              <span class="text-xs text-muted dark:text-slate-400 font-medium block">10 SaaS Terpisah</span>
              <p class="font-display text-xl text-muted dark:text-slate-500 line-through">
                {{ formatRupiah(separateToolsCost) }}
              </p>
              <span class="text-[11px] text-muted dark:text-slate-500">Est. ~Rp650rb/pengguna/bln</span>
            </div>

            <div class="space-y-1 border-t sm:border-t-0 sm:border-l border-line/80 dark:border-slate-700 pt-3 sm:pt-0 sm:pl-4">
              <span class="text-xs text-blue dark:text-cyan font-bold block">Dengan Madko Bisnis</span>
              <p class="font-display text-2xl font-bold text-ink dark:text-white">
                {{ formatRupiah(totalMadkoCost) }}
              </p>
              <span class="text-[11px] text-muted dark:text-slate-400">per bulan total</span>
            </div>

            <div class="sm:col-span-2 pt-3 border-t border-line/60 dark:border-slate-800 flex items-center justify-between">
              <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                🎉 Hemat ~{{ savingsPercent }}% per bulan
              </span>
              <span class="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                Hemat {{ formatRupiah(monthlySavings) }}/bln
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
