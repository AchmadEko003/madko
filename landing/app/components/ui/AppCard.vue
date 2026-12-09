<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'default' | 'ink' | 'blue' | 'violet'
    hoverable?: boolean
    borderTopColor?: 'cyan' | 'blue' | 'violet' | 'ink'
  }>(),
  {
    tone: 'default',
    hoverable: false,
    borderTopColor: undefined,
  }
)

const toneClasses = computed(() => {
  return (tone: string) => {
    switch (tone) {
      case 'ink':
        return 'bg-ink text-snow border-transparent'
      case 'blue':
        return 'bg-blue text-snow border-transparent'
      case 'violet':
        return 'bg-violet text-snow border-transparent'
      case 'default':
      default:
        return 'bg-snow dark:bg-ink-elevated text-ink dark:text-white border-line dark:border-ink-light'
    }
  }
})

const borderTopClasses = computed(() => {
  return (color?: string) => {
    switch (color) {
      case 'cyan':
        return 'border-t-[6px] border-t-cyan'
      case 'blue':
        return 'border-t-[6px] border-t-blue'
      case 'violet':
        return 'border-t-[6px] border-t-violet'
      case 'ink':
        return 'border-t-[6px] border-t-ink'
      default:
        return ''
    }
  }
})
</script>

<template>
  <div
    :class="[
      'rounded-3xl border p-5 sm:p-6 transition-all duration-200',
      toneClasses(tone),
      borderTopClasses(borderTopColor),
      hoverable ? 'hover:shadow-lift hover:border-slate-300' : '',
    ]"
  >
    <slot />
  </div>
</template>
