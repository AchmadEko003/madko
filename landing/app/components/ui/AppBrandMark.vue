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
  <img
    src="/favicon.svg"
    alt=""
    aria-hidden="true"
    :class="[
      'inline-block shrink-0 select-none object-contain',
      size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7',
    ]"
  />
</template>
