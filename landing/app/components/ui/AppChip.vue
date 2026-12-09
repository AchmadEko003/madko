<script setup lang="ts">
withDefaults(
  defineProps<{
    active?: boolean
    asLink?: boolean
    to?: string
    href?: string
  }>(),
  {
    active: false,
    asLink: false,
    to: undefined,
    href: undefined,
  }
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="[
      'inline-flex items-center justify-center shrink-0 min-h-[2.75rem] px-4 rounded-full font-semibold transition-all duration-200 select-none active:scale-95 text-sm sm:text-base',
      active
        ? 'bg-ink text-snow shadow-sm'
        : 'bg-transparent text-muted hover:text-ink hover:bg-slate-200/50',
    ]"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    :class="[
      'inline-flex items-center justify-center shrink-0 min-h-[2.75rem] px-4 rounded-full font-semibold transition-all duration-200 select-none active:scale-95 text-sm sm:text-base',
      active
        ? 'bg-ink text-snow shadow-sm'
        : 'bg-transparent text-muted hover:text-ink hover:bg-slate-200/50',
    ]"
  >
    <slot />
  </a>

  <button
    v-else
    type="button"
    :aria-pressed="active ? 'true' : 'false'"
    @click="emit('click', $event)"
    :class="[
      'inline-flex items-center justify-center shrink-0 min-h-[2.75rem] px-4 rounded-full font-semibold transition-all duration-200 select-none active:scale-95 text-sm sm:text-base border border-transparent',
      active
        ? 'bg-ink text-snow shadow-sm'
        : 'bg-transparent text-muted hover:text-ink hover:bg-slate-200/50',
    ]"
  >
    <slot />
  </button>
</template>
