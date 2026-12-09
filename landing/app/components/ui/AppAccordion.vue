<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    id?: string
    defaultOpen?: boolean
  }>(),
  {
    id: undefined,
    defaultOpen: false,
  }
)

const isOpen = ref(props.defaultOpen)

function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="bg-snow dark:bg-ink-elevated rounded-2xl border border-line dark:border-ink-light px-5 sm:px-6 transition-all duration-200 hover:border-slate-300 dark:hover:border-ink-light">
    <button
      type="button"
      :id="id ? `${id}-btn` : undefined"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :aria-controls="id ? `${id}-panel` : undefined"
      @click="toggle"
      class="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left font-semibold text-ink dark:text-white group cursor-pointer focus:outline-none"
    >
      <span class="text-base sm:text-lg group-hover:text-blue dark:group-hover:text-cyan transition-colors">
        {{ title }}
      </span>

      <span
        aria-hidden="true"
        class="w-2.5 h-2.5 border-r-2 border-b-2 border-ink dark:border-slate-200 shrink-0 transition-transform duration-200"
        :class="isOpen ? 'rotate-[225deg] -translate-y-0.5' : 'rotate-45 translate-y-[-2px]'"
      ></span>
    </button>

    <div
      v-show="isOpen"
      :id="id ? `${id}-panel` : undefined"
      role="region"
      class="pb-5 pt-1 text-muted dark:text-slate-300 leading-relaxed text-sm sm:text-base border-t border-line/40 dark:border-ink-light/60 animate-rise"
    >
      <slot />
    </div>
  </div>
</template>
