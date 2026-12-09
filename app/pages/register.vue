<script setup lang="ts">
import { ref, computed } from 'vue'

const { hashPassword, registerUser } = useAuth()
const { addToast } = useToast()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const isPasswordLongEnough = computed(() => password.value.length >= 8)
const isPasswordMatch = computed(() => confirmPassword.value.length > 0 && password.value === confirmPassword.value)

function validateEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
}

async function handleRegister() {
  errorMessage.value = ''
  const trimmedName = name.value.trim().replace(/\s+/g, ' ')
  const trimmedEmail = email.value.trim().toLowerCase()

  if (trimmedName.length < 2) {
    errorMessage.value = 'Nama minimal 2 karakter.'
    return
  }

  if (!validateEmail(trimmedEmail)) {
    errorMessage.value = 'Masukkan email yang valid.'
    return
  }

  if (password.value.length < 8) {
    errorMessage.value = 'Kata sandi minimal 8 karakter.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Ulangan kata sandi tidak sama.'
    return
  }

  isSubmitting.value = true
  try {
    const passHash = await hashPassword(password.value)
    const success = registerUser(trimmedName, trimmedEmail, passHash)

    if (!success) {
      errorMessage.value = 'Email ini sudah terdaftar di perangkat ini.'
      return
    }

    addToast({
      title: 'Akun berhasil dibuat!',
      description: `Selamat datang di Madko, ${trimmedName}.`,
      type: 'success',
    })

    router.push('/')
  } catch {
    errorMessage.value = 'Tidak bisa menyimpan akun di browser ini.'
  } finally {
    isSubmitting.value = false
  }
}

useSeoMeta({
  title: 'Daftar — MADKO',
  description: 'Daftar akun baru di Madko untuk semua alat dalam satu akun.',
})
</script>

<template>
  <main class="py-10 sm:py-16">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Register Card Form -->
        <section class="lg:col-span-7 max-w-xl animate-rise">
          <p class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-muted mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
            Daftar
          </p>

          <h1 class="font-display text-3xl sm:text-5xl text-ink font-semibold leading-tight">
            Mulai dari satu akun.
          </h1>

          <p class="mt-2 text-muted text-base sm:text-lg">
            Gratis untuk mulai. Tidak perlu kartu kredit.
          </p>

          <!-- Register Form -->
          <form @submit.prevent="handleRegister" class="mt-8 space-y-4 max-w-md">
            <UiAppInput
              id="register-name"
              name="name"
              type="text"
              v-model="name"
              label="Nama"
              placeholder="Nama kamu"
              autocomplete="name"
              required
              :minlength="2"
            />

            <UiAppInput
              id="register-email"
              name="email"
              type="email"
              v-model="email"
              label="Email"
              placeholder="nama@studio.com"
              autocomplete="email"
              inputmode="email"
              required
            />

            <UiAppInput
              id="register-password"
              name="password"
              type="password"
              v-model="password"
              label="Kata sandi"
              placeholder="Minimal 8 karakter"
              autocomplete="new-password"
              required
              :minlength="8"
            />

            <UiAppInput
              id="register-confirm"
              name="confirm"
              type="password"
              v-model="confirmPassword"
              label="Ulangi kata sandi"
              placeholder="Ketik ulang"
              autocomplete="new-password"
              required
              :minlength="8"
            />

            <!-- Password Requirements Helper -->
            <div class="text-xs space-y-1 pt-1 text-muted">
              <p :class="isPasswordLongEnough ? 'text-emerald-600 font-semibold' : ''">
                {{ isPasswordLongEnough ? '✓' : '•' }} Minimal 8 karakter
              </p>
              <p v-if="confirmPassword" :class="isPasswordMatch ? 'text-emerald-600 font-semibold' : 'text-rose-500 font-semibold'">
                {{ isPasswordMatch ? '✓ Kata sandi cocok' : '✕ Kata sandi belum cocok' }}
              </p>
            </div>

            <!-- Error message -->
            <p v-if="errorMessage" class="text-sm font-semibold text-violet" role="alert">
              {{ errorMessage }}
            </p>

            <UiAppButton
              type="submit"
              variant="ink"
              size="lg"
              block
              :loading="isSubmitting"
            >
              Buat akun
            </UiAppButton>
          </form>

          <p class="mt-5 text-sm text-muted">
            Sudah punya akun?
            <NuxtLink to="/login" class="text-blue font-bold hover:underline ml-1">
              Masuk
            </NuxtLink>
          </p>

          <p class="mt-2 text-xs text-muted">
            Simulasi di browser ini. Belum akun sungguhan.
          </p>
        </section>

        <!-- Right: Color Swatch -->
        <div class="lg:col-span-5 hidden lg:flex justify-center" aria-hidden="true">
          <div class="w-full max-w-[18rem] aspect-[4/5] flex flex-col rounded-3xl overflow-hidden shadow-glow">
            <div class="flex-1 flex items-center justify-center font-bold tracking-widest text-sm bg-cyan text-cyan-ink">
              26D1F7
            </div>
            <div class="flex-1 flex items-center justify-center font-bold tracking-widest text-sm bg-blue text-snow">
              2669F7
            </div>
            <div class="flex-1 flex items-center justify-center font-bold tracking-widest text-sm bg-violet text-snow">
              4C26F7
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
