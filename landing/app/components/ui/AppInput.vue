<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    id?: string
    name?: string
    label?: string
    type?: string
    placeholder?: string
    required?: boolean
    minlength?: number
    autocomplete?: string
    inputmode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'
    error?: string
    hint?: string
    disabled?: boolean
  }>(),
  {
    modelValue: '',
    id: undefined,
    name: undefined,
    label: '',
    type: 'text',
    placeholder: '',
    required: false,
    minlength: undefined,
    autocomplete: undefined,
    inputmode: undefined,
    error: '',
    hint: '',
    disabled: false,
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const isPasswordVisible = ref(false)

const computedType = computed(() => {
  if (props.type === 'password') {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function togglePassword() {
  isPasswordVisible.value = !isPasswordVisible.value
}
</script>

<template>
  <div class="grid gap-1.5 text-sm font-semibold">
    <label v-if="label" :for="id" class="text-muted dark:text-slate-400">
      {{ label }}
    </label>

    <div class="relative">
      <input
        :id="id"
        :name="name"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :minlength="minlength"
        :autocomplete="autocomplete"
        :inputmode="inputmode"
        :disabled="disabled"
        @input="onInput"
        :class="[
          'w-full min-h-[3rem] rounded-2xl border px-3.5 bg-snow dark:bg-ink-surface text-ink dark:text-white font-medium text-base transition-all duration-200 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed',
          props.type === 'password' ? 'pr-16' : '',
          error
            ? 'border-violet focus:border-violet focus:ring-4 focus:ring-violet/20'
            : 'border-line dark:border-ink-light focus:border-blue dark:focus:border-cyan focus:ring-4 focus:ring-blue/15 hover:border-slate-300 dark:hover:border-ink-light',
        ]"
      />

      <button
        v-if="props.type === 'password'"
        type="button"
        @click="togglePassword"
        :aria-label="isPasswordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
        class="absolute right-1 top-1/2 -translate-y-1/2 min-w-[3rem] min-h-[2.5rem] px-2.5 text-xs font-bold text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white transition-colors flex items-center justify-center rounded-xl"
      >
        {{ isPasswordVisible ? 'Tutup' : 'Lihat' }}
      </button>
    </div>

    <p v-if="error" class="text-xs font-semibold text-violet mt-0.5" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" class="text-xs text-muted dark:text-slate-400 mt-0.5">
      {{ hint }}
    </p>
  </div>
</template>
