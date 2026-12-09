<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
  }>(),
  {
    title: '',
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
}>()

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

watch(
  () => props.modelValue,
  (val) => {
    if (typeof document !== 'undefined') {
      if (val) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
        @click.self="close"
      >
        <div
          class="w-full max-w-md bg-snow dark:bg-ink-elevated rounded-3xl p-6 sm:p-7 shadow-lift border border-line dark:border-ink-light animate-rise relative"
          role="dialog"
          aria-modal="true"
        >
          <div class="flex items-start justify-between gap-4 mb-3">
            <h2 v-if="title" class="font-display text-2xl font-semibold text-ink dark:text-white">
              {{ title }}
            </h2>
            <button
              type="button"
              @click="close"
              aria-label="Tutup"
              class="w-8 h-8 rounded-full border border-line dark:border-ink-light flex items-center justify-center text-muted dark:text-slate-400 hover:text-ink dark:hover:text-white hover:bg-paper dark:hover:bg-ink-light transition-colors shrink-0 ml-auto"
            >
              ✕
            </button>
          </div>

          <div class="text-muted dark:text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">
            <slot />
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <slot name="actions">
              <UiAppButton variant="ink" @click="close">
                Mengerti
              </UiAppButton>
            </slot>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
