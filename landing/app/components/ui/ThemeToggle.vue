<script setup lang="ts">
const { currentTheme, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    @click="toggleTheme"
    :aria-label="currentTheme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'"
    :title="currentTheme === 'dark' ? 'Mode Terang' : 'Mode Gelap'"
    class="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-ink dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-ink-elevated transition-all select-none active:scale-95 cursor-pointer"
  >
    <!-- Sun icon when dark (click to turn light) -->
    <svg
      v-if="currentTheme === 'dark'"
      class="w-5 h-5 text-amber-300"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>

    <!-- Moon icon when light (click to turn dark) -->
    <svg
      v-else
      class="w-5 h-5"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  </button>
</template>
