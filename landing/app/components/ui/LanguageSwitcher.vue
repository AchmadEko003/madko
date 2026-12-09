<script setup lang="ts">
const { currentLocale, toggleLanguage, setLanguage } = useLanguage()
</script>

<template>
  <button
    type="button"
    @click="toggleLanguage"
    :aria-label="currentLocale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'"
    :title="currentLocale === 'id' ? 'Ganti ke English' : 'Switch to Bahasa Indonesia'"
    class="flex items-center gap-1 px-2.5 py-1 rounded-full border border-line dark:border-ink-light bg-snow dark:bg-ink-elevated text-xs font-bold text-muted dark:text-slate-300 hover:text-ink dark:hover:text-white transition-all select-none active:scale-95 cursor-pointer"
  >
    <span :class="currentLocale === 'id' ? 'text-blue dark:text-cyan' : 'opacity-60'">ID</span>
    <span class="text-slate-300 dark:text-slate-600">/</span>
    <span :class="currentLocale === 'en' ? 'text-blue dark:text-cyan' : 'opacity-60'">EN</span>
  </button>
</template>
