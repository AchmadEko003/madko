<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to?: string
    href?: string
    type?: 'button' | 'submit' | 'reset'
    variant?: 'ink' | 'ghost' | 'cyan' | 'blue' | 'violet'
    size?: 'sm' | 'md' | 'lg'
    block?: boolean
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    to: undefined,
    href: undefined,
    type: 'button',
    variant: 'ink',
    size: 'md',
    block: false,
    disabled: false,
    loading: false,
  }
)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'ghost':
      return 'bg-transparent border-line dark:border-ink-light text-ink dark:text-slate-200 hover:bg-snow dark:hover:bg-ink-elevated hover:border-slate-300 dark:hover:border-ink-light'
    case 'cyan':
      return 'bg-cyan text-cyan-ink border-transparent hover:brightness-105 shadow-sm'
    case 'blue':
      return 'bg-blue text-snow border-transparent hover:bg-blue-hover shadow-sm'
    case 'violet':
      return 'bg-violet text-snow border-transparent hover:bg-violet-hover shadow-sm'
    case 'ink':
    default:
      return 'bg-ink dark:bg-white text-snow dark:text-ink border-transparent hover:bg-ink-hover dark:hover:bg-slate-100 shadow-sm'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'min-h-[2.25rem] px-3.5 text-sm'
    case 'lg':
      return 'min-h-[3.25rem] px-6 text-lg'
    case 'md':
    default:
      return 'min-h-[2.75rem] px-5 text-base'
  }
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="[
      'inline-flex items-center justify-center font-bold rounded-full border transition-all duration-200 text-center select-none active:scale-[0.96]',
      variantClasses,
      sizeClasses,
      block ? 'w-full' : '',
      disabled ? 'opacity-60 pointer-events-none' : '',
    ]"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    :class="[
      'inline-flex items-center justify-center font-bold rounded-full border transition-all duration-200 text-center select-none active:scale-[0.96]',
      variantClasses,
      sizeClasses,
      block ? 'w-full' : '',
      disabled ? 'opacity-60 pointer-events-none' : '',
    ]"
  >
    <slot />
  </a>

  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : 'false'"
    :class="[
      'inline-flex items-center justify-center font-bold rounded-full border transition-all duration-200 text-center select-none active:scale-[0.96] disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100',
      variantClasses,
      sizeClasses,
      block ? 'w-full' : '',
    ]"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
    </svg>
    <slot />
  </button>
</template>
