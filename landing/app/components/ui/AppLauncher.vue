<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isOpen = ref(false)
const launcherRef = ref<HTMLElement | null>(null)

const { apps } = useConstellation()
const { t } = useLanguage()

const liveApps = computed(() => apps.filter((a) => a.isLive))
const comingSoonApps = computed(() => apps.filter((a) => !a.isLive))

function toggle() {
  isOpen.value = !isOpen.value
}

function close() {
  isOpen.value = false
}

function handleClickOutside(e: MouseEvent) {
  if (launcherRef.value && !launcherRef.value.contains(e.target as Node)) {
    close()
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) {
    close()
  }
}

onMounted(() => {
  window.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="launcherRef" class="relative">
    <!-- 9-dot Launcher Button (Google/Proton Umbrella Style) -->
    <button
      type="button"
      @click.stop="toggle"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :aria-label="t('launcher.aria')"
      :title="t('launcher.aria')"
      :class="[
        'w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer select-none active:scale-95',
        isOpen
          ? 'bg-snow dark:bg-ink-elevated border border-line dark:border-ink-light shadow-sm text-blue dark:text-cyan'
          : 'text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-ink-elevated/60',
      ]"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="5" cy="5" r="2" />
        <circle cx="12" cy="5" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="12" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="12" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
      </svg>
    </button>

    <!-- App Launcher Bento Popover -->
    <Transition
      enter-active-class="transition-[opacity,transform] duration-100 ease-out origin-top-right"
      enter-from-class="opacity-0 -translate-y-1 scale-[0.97]"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-[opacity,transform] duration-75 ease-in origin-top-right"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1 scale-[0.97]"
    >
      <div
        v-if="isOpen"
        class="fixed inset-x-3 top-[4.5rem] sm:inset-x-auto sm:absolute sm:right-0 sm:top-14 z-50 sm:w-96 bg-snow dark:bg-ink-surface border border-line dark:border-white/10 rounded-3xl p-5 shadow-2xl will-change-[transform,opacity]"
      >
        <div class="pb-3 mb-3 border-b border-line/60 dark:border-white/10">
          <h3 class="font-display font-bold text-lg text-ink dark:text-white">
            {{ t('launcher.title') }}
          </h3>
          <p class="text-xs text-muted dark:text-slate-400">
            {{ t('launcher.subtitle') }}
          </p>
        </div>

        <!-- Sudah Live Section -->
        <div class="mb-3">
          <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 px-1 block mb-1.5">
            {{ t('launcher.liveSection') }}
          </span>
          <a
            v-for="live in liveApps"
            :key="live.id"
            :href="live.url"
            target="_blank"
            rel="noopener noreferrer"
            @click="close"
            class="group flex items-center gap-3 p-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-50/50 dark:bg-emerald-950/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors duration-150"
          >
            <UiAppIcon :id="live.id" :band="live.band" size="md" :is-live="true" class="group-hover:scale-105" />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-sm text-ink dark:text-white truncate">{{ live.name }}</span>
                <span class="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold uppercase">
                  Live ↗
                </span>
              </div>
              <span class="text-xs text-muted dark:text-slate-400 line-clamp-2 leading-relaxed mt-0.5">{{ t(`apps.${live.id}.tagline`) }}</span>
            </div>
          </a>
        </div>

        <!-- Coming Soon Section -->
        <div class="space-y-2">
          <span class="text-[10px] font-bold uppercase tracking-wider text-violet dark:text-violet-300 px-1 block">
            {{ t('launcher.comingSoonSection') }}
          </span>
          <NuxtLink
            v-for="app in comingSoonApps"
            :key="app.id"
            :to="`/products#${app.id}`"
            @click="close"
            class="group flex items-center gap-3 p-2.5 rounded-2xl border border-violet/20 bg-violet/5 dark:bg-violet/10 hover:bg-violet/10 dark:hover:bg-violet/20 transition-colors duration-150"
          >
            <UiAppIcon :id="app.id" :band="app.band" size="md" class="group-hover:scale-105" />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-sm text-ink dark:text-white truncate">{{ app.name }}</span>
                <span class="px-1.5 py-0.5 rounded-full bg-violet/15 text-violet dark:text-violet-300 text-[10px] font-extrabold uppercase">
                  Coming Soon
                </span>
              </div>
              <span class="text-xs text-muted dark:text-slate-400 line-clamp-2 leading-relaxed mt-0.5">{{ t(`apps.${app.id}.tagline`) }}</span>
            </div>
          </NuxtLink>

          <!-- Next Apps Teaser -->
          <div class="p-2.5 rounded-2xl border border-dashed border-line dark:border-ink-light text-center text-xs text-muted dark:text-slate-400">
            {{ t('launcher.teaser') }}
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-4 pt-3 border-t border-line/60 dark:border-ink-border flex items-center justify-between text-xs text-muted dark:text-slate-400">
          <span>{{ t('launcher.footerNote') }}</span>
          <NuxtLink to="/products" @click="close" class="text-blue dark:text-cyan font-semibold hover:underline">
            {{ t('launcher.catalogLink') }}
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </div>
</template>
