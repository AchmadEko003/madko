<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    id: string
    band?: 'cyan' | 'blue' | 'violet'
    size?: 'xs' | 'sm' | 'md' | 'lg'
    isLive?: boolean
    showLiveDot?: boolean
  }>(),
  {
    band: 'blue',
    size: 'md',
    isLive: false,
    showLiveDot: false,
  }
)

const containerSizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'w-6 h-6 rounded-lg'
    case 'sm':
      return 'w-8 h-8 rounded-xl'
    case 'lg':
      return 'w-12 h-12 rounded-2xl'
    case 'md':
    default:
      return 'w-10 h-10 rounded-xl'
  }
})

const iconSizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'w-3.5 h-3.5'
    case 'sm':
      return 'w-4 h-4'
    case 'lg':
      return 'w-6 h-6'
    case 'md':
    default:
      return 'w-5 h-5'
  }
})

const bandClasses = computed(() => {
  switch (props.band) {
    case 'cyan':
      return 'bg-cyan text-cyan-ink'
    case 'violet':
      return 'bg-violet text-snow'
    case 'blue':
    default:
      return 'bg-blue text-snow'
  }
})
</script>

<template>
  <span
    :class="[
      'relative inline-flex items-center justify-center shrink-0 shadow-sm transition-transform',
      containerSizeClasses,
      bandClasses,
    ]"
  >
    <!-- Live indicator dot -->
    <span
      v-if="isLive && showLiveDot"
      class="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5"
    >
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-snow dark:ring-slate-900"></span>
    </span>

    <!-- Mail -->
    <svg v-if="id === 'mail'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>

    <!-- Calendar -->
    <svg v-else-if="id === 'calendar'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>

    <!-- Meet -->
    <svg v-else-if="id === 'meet'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>

    <!-- Drive -->
    <svg v-else-if="id === 'drive'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m14 2 8 8-8 8H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
    </svg>

    <!-- Docs -->
    <svg v-else-if="id === 'docs'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
    </svg>

    <!-- Sheets -->
    <svg v-else-if="id === 'sheets'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <line x1="3" x2="21" y1="9" y2="9" />
      <line x1="3" x2="21" y1="15" y2="15" />
      <line x1="9" x2="9" y1="3" y2="21" />
    </svg>

    <!-- MadTools -->
    <svg v-else-if="id === 'tools'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="18" x2="12" y2="12" />
      <line x1="9" y1="15" x2="15" y2="15" />
    </svg>

    <!-- MadExtractor -->
    <svg v-else-if="id === 'extractor'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M2 15h10" />
      <path d="m9 18 3-3-3-3" />
    </svg>

    <!-- Keys -->
    <svg v-else-if="id === 'keys'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="m21 2-9.6 9.6" />
      <path d="m15.5 7.5 3 3L22 7l-3-3" />
    </svg>

    <!-- Lock -->
    <svg v-else-if="id === 'lock'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>

    <!-- Tunnel -->
    <svg v-else-if="id === 'tunnel'" :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>

    <!-- Mind (default) -->
    <svg v-else :class="iconSizeClasses" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2a8 8 0 0 0-8 8c0 3 2 5.5 4 7v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3c2-1.5 4-4 4-7a8 8 0 0 0-8-8z" />
      <line x1="9.5" y1="20" x2="14.5" y2="20" />
    </svg>
  </span>
</template>
