<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <footer class="pt-14 pb-16 border-t border-line dark:border-ink-border text-muted dark:text-slate-400 bg-paper/40 dark:bg-ink">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        <!-- Col 1: Brand & Spectrum -->
        <div class="lg:col-span-4 space-y-3">
          <div class="inline-flex items-center">
            <img src="/logo-light.svg" alt="MADKO" class="h-6 w-auto dark:hidden select-none" />
            <img src="/logo-dark.svg" alt="MADKO" class="h-6 w-auto hidden dark:block select-none" />
          </div>
          <p class="max-w-sm text-sm leading-relaxed text-muted dark:text-slate-400">
            {{ t('footer.desc') }}
          </p>
          <div aria-hidden="true" class="h-1.5 w-full max-w-[7rem] rounded-full bg-blue"></div>
        </div>

        <!-- Col 2: Aplikasi -->
        <div class="lg:col-span-3 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            {{ t('footer.colApps') }}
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
              <NuxtLink to="/products#extractor" class="hover:text-ink dark:hover:text-white transition-colors inline-flex items-center gap-1.5">
                <span>MadExtractor</span>
                <span class="px-1.5 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-[10px] font-bold">Coming Soon</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 3: Navigasi -->
        <div class="lg:col-span-2 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            {{ t('footer.colNav') }}
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/#products" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.navApps') }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/#faq" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.navFaq') }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/products" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.navDetail') }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 4: Legal -->
        <div class="lg:col-span-3 space-y-2.5">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
            {{ t('footer.colLegal') }}
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink to="/terms" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.legalTerms') }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/privacy" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.legalPrivacy') }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms?app=tools" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.legalTools') }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-6 border-t border-line/60 dark:border-ink-border text-xs sm:text-sm text-muted dark:text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
        <span>© 2026 Madko.</span>
        <div class="flex items-center gap-4">
          <NuxtLink to="/terms" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.termsShort') }}</NuxtLink>
          <NuxtLink to="/privacy" class="hover:text-ink dark:hover:text-white transition-colors">{{ t('footer.privacyShort') }}</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
