<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getPrivacyScopes, type LegalScopeId } from '~/composables/useLegalDocs'

const { currentLocale, t } = useLanguage()
const route = useRoute()
const router = useRouter()

function parseScope(val: unknown): LegalScopeId {
  if (val === 'tools' || val === 'extractor' || val === 'general') return val
  return 'general'
}

const activeScopeId = ref<LegalScopeId>(parseScope(route.query.app))

watch(
  () => route.query.app,
  (val) => {
    activeScopeId.value = parseScope(val)
  }
)

function selectScope(id: LegalScopeId) {
  activeScopeId.value = id
  router.replace({ query: id === 'general' ? {} : { app: id } })
}

const scopes = computed(() => getPrivacyScopes(currentLocale.value))

const activeScope = computed(() => {
  return scopes.value.find((s) => s.id === activeScopeId.value) || scopes.value[0]
})

const termsLink = computed(() => {
  return activeScopeId.value === 'general' ? '/terms' : `/terms?app=${activeScopeId.value}`
})

const seoTitle = () =>
  currentLocale.value === 'en'
    ? 'Privacy Policy — MADKO'
    : 'Kebijakan Privasi — MADKO'

const seoDesc = () =>
  currentLocale.value === 'en'
    ? 'General Privacy Policy for MADKO and per-app privacy details for MadTools (Live) and MadExtractor (Coming Soon).'
    : 'Kebijakan Privasi umum Madko serta kebijakan privasi tiap aplikasi: MadTools (Live) dan MadExtractor (Coming Soon).'

useSeoMeta({
  title: seoTitle,
  description: seoDesc,
  ogTitle: seoTitle,
  ogDescription: seoDesc,
  ogUrl: 'https://madko.id/privacy',
  ogLocale: () => (currentLocale.value === 'en' ? 'en_US' : 'id_ID'),
  twitterTitle: seoTitle,
  twitterDescription: seoDesc,
})

useHead({
  link: [{ rel: 'canonical', href: 'https://madko.id/privacy' }],
})
</script>

<template>
  <main id="content" class="py-10 sm:py-14">
    <div class="max-w-container mx-auto px-4 sm:px-6 max-w-4xl">
      <!-- Page Header -->
      <div class="mb-8">
        <UiSpectrumBar height="h-1.5" rounded class="max-w-[7rem] mb-4" />
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-blue dark:text-cyan mb-1.5">
              {{ t('legal.privacyKicker') }}
            </p>
            <h1 class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white">
              {{ t('legal.privacyTitle') }}
            </h1>
          </div>
          <NuxtLink
            :to="termsLink"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-snow dark:bg-ink-surface border border-line dark:border-ink-light text-xs sm:text-sm font-bold text-ink dark:text-white hover:border-blue dark:hover:border-cyan transition-colors"
          >
            <span>{{ t('legal.toTerms') }}</span>
            <span>→</span>
          </NuxtLink>
        </div>
        <p class="mt-3 text-muted dark:text-slate-300 text-base sm:text-lg max-w-2xl">
          {{ t('legal.privacyDesc') }}
        </p>
      </div>

      <!-- Per-App Scope Switcher -->
      <div class="flex flex-wrap gap-2 mb-6" role="tablist" :aria-label="t('legal.privacyTabAria')">
        <button
          v-for="scope in scopes"
          :key="scope.id"
          type="button"
          role="tab"
          :aria-selected="activeScopeId === scope.id ? 'true' : 'false'"
          @click="selectScope(scope.id)"
          :class="[
            'inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer select-none active:scale-95',
            activeScopeId === scope.id
              ? 'bg-ink dark:bg-white text-snow dark:text-ink border-transparent shadow-sm'
              : 'bg-snow dark:bg-ink-surface text-muted dark:text-slate-300 border-line dark:border-ink-light hover:border-slate-400 dark:hover:border-white/30',
          ]"
        >
          <span>{{ scope.name }}</span>
          <span
            :class="[
              'px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase',
              activeScopeId === scope.id
                ? 'bg-white/20 dark:bg-ink/10 text-current'
                : scope.isLive
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : scope.band === 'violet'
                    ? 'bg-violet/15 text-violet dark:text-violet-300'
                    : 'bg-cyan/20 text-cyan-ink dark:text-cyan',
            ]"
          >
            {{ scope.badge }}
          </span>
        </button>
      </div>

      <!-- Legal Content Card -->
      <article
        v-if="activeScope"
        class="bg-snow dark:bg-ink-surface border border-line dark:border-ink-border rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 animate-rise"
      >
        <header class="pb-6 border-b border-line/70 dark:border-ink-border space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <UiAppIcon
                v-if="activeScope.id !== 'general'"
                :id="activeScope.id"
                :band="activeScope.band"
                size="md"
                :is-live="activeScope.isLive"
              />
              <UiAppBrandMark v-else size="md" />
              <div>
                <h2 class="font-display text-2xl font-bold text-ink dark:text-white">
                  {{ activeScope.name }}
                </h2>
                <p class="text-xs text-muted dark:text-slate-400">
                  {{ t('legal.updated') }} {{ activeScope.lastUpdated }}
                </p>
              </div>
            </div>

            <a
              v-if="activeScope.url"
              :href="activeScope.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
            >
              <span>Buka {{ activeScope.name }}</span>
              <span>↗</span>
            </a>
          </div>

          <p class="text-sm sm:text-base text-muted dark:text-slate-300 leading-relaxed pt-1">
            {{ activeScope.summary }}
          </p>
        </header>

        <!-- Sections -->
        <div class="space-y-6">
          <section v-for="sec in activeScope.sections" :key="sec.heading" class="space-y-2.5">
            <h3 class="font-display text-lg sm:text-xl font-bold text-ink dark:text-white">
              {{ sec.heading }}
            </h3>
            <p class="text-sm sm:text-base text-muted dark:text-slate-300 leading-relaxed">
              <template v-for="(part, pIdx) in sec.body.split('madkostudio@gmail.com')" :key="pIdx">
                <a
                  v-if="pIdx > 0"
                  href="mailto:madkostudio@gmail.com"
                  class="inline-flex items-center px-2 py-0.5 rounded-md bg-blue/10 dark:bg-blue/20 text-blue dark:text-cyan font-bold hover:underline"
                >madkostudio@gmail.com</a>{{ part }}
              </template>
            </p>
            <ul v-if="sec.points?.length" class="space-y-2 pt-1">
              <li
                v-for="(pt, idx) in sec.points"
                :key="idx"
                :class="[
                  'pl-3.5 border-l-2 text-sm sm:text-base text-ink dark:text-slate-200 leading-relaxed',
                  activeScope.band === 'cyan'
                    ? 'border-l-cyan'
                    : activeScope.band === 'violet'
                      ? 'border-l-violet'
                      : 'border-l-blue',
                ]"
              >
                {{ pt }}
              </li>
            </ul>
          </section>
        </div>

        <!-- Bottom Cross-Link -->
        <footer class="pt-6 border-t border-line/70 dark:border-ink-border flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <NuxtLink to="/" class="text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white font-semibold">
            {{ t('legal.backHome') }}
          </NuxtLink>
          <NuxtLink :to="termsLink" class="font-bold text-blue dark:text-cyan hover:underline">
            {{ t('legal.readTerms') }} {{ activeScope.name }} →
          </NuxtLink>
        </footer>
      </article>
    </div>
  </main>
</template>
