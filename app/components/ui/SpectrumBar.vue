<script setup lang="ts">
withDefaults(
  defineProps<{
    height?: string
    rounded?: boolean
  }>(),
  {
    height: 'h-1.5',
    rounded: false,
  }
)
</script>

<template>
  <div
    aria-hidden="true"
    :class="[
      'grid grid-cols-3 w-full shrink-0 overflow-hidden',
      height,
      rounded ? 'rounded-full' : '',
    ]"
  >
    <i class="bg-cyan not-italic h-full block"></i>
    <i class="bg-blue not-italic h-full block"></i>
    <i class="bg-violet not-italic h-full block"></i>
  </div>
</template>
