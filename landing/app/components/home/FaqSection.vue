<script setup lang="ts">
const { t } = useLanguage()

const faqs = computed(() => [
  {
    id: 'q1',
    question: t('faq.q1'),
    answer: t('faq.a1'),
    defaultOpen: true,
  },
  {
    id: 'q2',
    question: t('faq.q2'),
    answer: t('faq.a2'),
    defaultOpen: false,
  },
  {
    id: 'q3',
    question: t('faq.q3'),
    answer: t('faq.a3'),
    defaultOpen: false,
  },
  {
    id: 'q4',
    question: t('faq.q4'),
    answer: t('faq.a4'),
    defaultOpen: false,
  },
])
</script>

<template>
  <section id="faq" class="py-12 sm:py-16 lg:py-20">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left: Intro & Quick Action -->
        <div class="lg:col-span-4 lg:sticky lg:top-24">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper dark:bg-ink-elevated border border-line dark:border-ink-light text-muted dark:text-slate-300 font-bold text-xs uppercase tracking-wider mb-3">
            {{ t('faq.kicker') }}
          </span>
          <h2 class="font-display text-3xl sm:text-4xl text-ink dark:text-white leading-tight font-extrabold tracking-tight">
            {{ t('faq.title') }}
          </h2>
          <p class="mt-3 text-muted dark:text-slate-400 text-base leading-relaxed">
            {{ t('faq.desc') }}
          </p>

          <div class="mt-6 p-5 rounded-3xl bg-snow dark:bg-ink-surface border border-line dark:border-ink-border shadow-sm">
            <p class="text-sm font-bold text-ink dark:text-white">
              {{ t('faq.ctaTitle') }}
            </p>
            <p class="text-xs text-muted dark:text-slate-400 mt-1 mb-4">
              {{ t('faq.ctaDesc') }}
            </p>
            <a
              href="https://tools.madko.id"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center w-full gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              <span>{{ t('faq.ctaBtn') }}</span>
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
