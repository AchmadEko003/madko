<script setup lang="ts">
const { toasts, removeToast } = useToast()
</script>

<template>
  <Teleport to="body">
    <div
      aria-live="polite"
      class="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <TransitionGroup
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-3 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-start gap-3 p-4 rounded-2xl bg-snow border border-line shadow-lift text-ink"
        >
          <!-- Toast Icon based on type -->
          <span
            :class="[
              'w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold',
              toast.type === 'error'
                ? 'bg-rose-100 text-rose-600'
                : toast.type === 'warning'
                ? 'bg-amber-100 text-amber-600'
                : 'bg-emerald-100 text-emerald-600',
            ]"
          >
            {{ toast.type === 'error' ? '✕' : toast.type === 'warning' ? '!' : '✓' }}
          </span>

          <div class="flex-1 text-sm">
            <h4 class="font-bold text-ink leading-tight">
              {{ toast.title }}
            </h4>
            <p v-if="toast.description" class="text-xs text-muted mt-0.5 leading-relaxed">
              {{ toast.description }}
            </p>
          </div>

          <button
            type="button"
            @click="removeToast(toast.id)"
            class="text-muted hover:text-ink text-xs p-1 rounded-lg hover:bg-paper transition-colors shrink-0"
            aria-label="Tutup notifikasi"
          >
            ✕
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
