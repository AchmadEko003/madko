<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    size: 'md',
  }
)
</script>

<template>
  <span
    aria-hidden="true"
    :class="[
      'inline-flex flex-col overflow-hidden rounded-[0.28rem] shadow-sm shrink-0',
      size === 'sm' ? 'w-3.5 h-4.5' : size === 'lg' ? 'w-6 h-8' : 'w-[1.15rem] h-[1.45rem]',
    ]"
  >
    <i class="block flex-1 bg-cyan not-italic"></i>
    <i class="block flex-1 bg-blue not-italic"></i>
    <i class="block flex-1 bg-violet not-italic"></i>
  </span>
</template>
