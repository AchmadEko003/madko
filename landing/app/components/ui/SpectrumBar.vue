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
      'w-full shrink-0 overflow-hidden bg-blue',
      height,
      rounded ? 'rounded-full' : '',
    ]"
  ></div>
</template>
