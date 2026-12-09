<script setup lang="ts">
import { ref } from 'vue'

const { user, hashPassword, login } = useAuth()
const { addToast } = useToast()
const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(true)
const errorMessage = ref('')
const isSubmitting = ref(false)

function validateEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
}

async function handleLogin() {
  errorMessage.value = ''
  const trimmedEmail = email.value.trim().toLowerCase()

  if (!validateEmail(trimmedEmail) || password.value.length < 8) {
    errorMessage.value = 'Periksa email dan kata sandi (minimal 8 karakter).'
    return
  }

  isSubmitting.value = true
  try {
    const passHash = await hashPassword(password.value)
    const success = login(trimmedEmail, passHash, remember.value)

    if (!success) {
      errorMessage.value = 'Email atau kata sandi tidak cocok.'
      return
    }

    addToast({
      title: 'Selamat datang kembali!',
      description: `Berhasil masuk ke akun Madko.`,
      type: 'success',
    })

    router.push('/')
  } catch {
    errorMessage.value = 'Tidak bisa memeriksa kata sandi di browser ini.'
  } finally {
    isSubmitting.value = false
  }
}

useSeoMeta({
  title: 'Masuk — MADKO',
  description: 'Masuk ke satu akun Madko untuk surat, berkas, kalender, dan sisanya.',
})
</script>

<template>
  <main class="py-10 sm:py-16">
    <div class="max-w-container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Login Card Form -->
        <section class="lg:col-span-7 max-w-xl animate-rise">
          <p class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-muted mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-blue shrink-0"></span>
            Masuk
          </p>

          <h1 class="font-display text-3xl sm:text-5xl text-ink font-semibold leading-tight">
            Selamat datang kembali.
          </h1>

          <p class="mt-2 text-muted text-base sm:text-lg">
            Satu akun untuk surat, berkas, kalender, dan sisanya.
          </p>

          <!-- Current session notification if already logged in -->
          <div v-if="user" class="my-4 p-4 rounded-2xl bg-blue/10 border border-blue/20 text-blue font-semibold text-sm">
            Sedang masuk sebagai <strong>{{ user.name }}</strong> ({{ user.email }}).
            <NuxtLink to="/" class="underline ml-2">Ke Beranda →</NuxtLink>
          </div>

          <!-- Login Form -->
          <form @submit.prevent="handleLogin" class="mt-8 space-y-4 max-w-md">
            <UiAppInput
              id="login-email"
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
              id="login-password"
              name="password"
              type="password"
              v-model="password"
              label="Kata sandi"
              placeholder="Minimal 8 karakter"
              autocomplete="current-password"
              required
              :minlength="8"
            />

            <!-- Remember Me -->
            <label class="flex items-center gap-2.5 text-muted font-medium text-sm cursor-pointer select-none">
              <input
                type="checkbox"
                v-model="remember"
                class="w-4 h-4 rounded text-blue focus:ring-blue accent-blue cursor-pointer"
              />
              <span>Ingat saya di perangkat ini</span>
            </label>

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
              Masuk
            </UiAppButton>
          </form>

          <p class="mt-5 text-sm text-muted">
            Belum punya akun?
            <NuxtLink to="/register" class="text-blue font-bold hover:underline ml-1">
              Daftar gratis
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
