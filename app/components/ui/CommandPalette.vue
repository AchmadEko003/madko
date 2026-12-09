<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

const isOpen = useState<boolean>('cmd_palette_open', () => false)
const searchQuery = ref('')
const selectedIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)
const router = useRouter()

const { apps } = useConstellation()

interface CommandItem {
  id: string
  title: string
  subtitle: string
  category: 'Aplikasi' | 'Halaman' | 'Aksi'
  action: () => void
  isLive?: boolean
}

const commands = computed<CommandItem[]>(() => {
  const list: CommandItem[] = []

  // Apps
  apps.forEach((app) => {
    list.push({
      id: `app-${app.id}`,
      title: app.name,
      subtitle: `${app.tagline} (${app.group})`,
      category: 'Aplikasi',
      isLive: app.isLive,
      action: () => {
        if (app.url) {
          window.open(app.url, '_blank')
        } else {
          router.push(`/produk#${app.id}`)
        }
      },
    })
  })

  // Quick navigation
  list.push({
    id: 'nav-faq',
    title: 'Tanya Jawab (FAQ)',
    subtitle: 'Pertanyaan yang sering ditanyakan seputar Madko',
    category: 'Halaman',
    action: () => router.push('/#faq'),
  })
  list.push({
    id: 'nav-detail',
    title: 'Katalog Detail Produk',
    subtitle: 'Uraian mendalam seluruh produk Madko',
    category: 'Halaman',
    action: () => router.push('/produk'),
  })
  list.push({
    id: 'nav-terms',
    title: 'Ketentuan Layanan (ToS)',
    subtitle: 'Ketentuan umum & per aplikasi (MadTools, MadExtractor)',
    category: 'Halaman',
    action: () => router.push('/terms'),
  })
  list.push({
    id: 'nav-privacy',
    title: 'Kebijakan Privasi (Privacy Policy)',
    subtitle: 'Kebijakan privasi umum & per aplikasi',
    category: 'Halaman',
    action: () => router.push('/privacy'),
  })

  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return list
  return list.filter((item) => {
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    )
  })
})

function open() {
  isOpen.value = true
  searchQuery.value = ''
  selectedIndex.value = 0
  nextTick(() => {
    inputRef.value?.focus()
  })
}

function close() {
  isOpen.value = false
}

function executeSelected() {
  const item = commands.value[selectedIndex.value]
  if (item) {
    close()
    item.action()
  }
}

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isOpen.value) close()
    else open()
    return
  }

  if (!isOpen.value) return

  if (e.key === 'Escape') {
    close()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % Math.max(1, commands.value.length)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + commands.value.length) % Math.max(1, commands.value.length)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    executeSelected()
  }
}

defineExpose({
  open,
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24 bg-ink/50 backdrop-blur-sm"
        @click.self="close"
      >
        <div
          class="w-full max-w-xl bg-snow dark:bg-slate-900 rounded-3xl shadow-glow border border-line dark:border-slate-700 overflow-hidden flex flex-col animate-rise"
          role="dialog"
          aria-modal="true"
        >
          <!-- Search Input -->
          <div class="flex items-center gap-3 px-5 py-4 border-b border-line dark:border-slate-800 bg-paper/50 dark:bg-slate-800/50">
            <svg class="w-5 h-5 text-muted dark:text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref="inputRef"
              v-model="searchQuery"
              type="text"
              placeholder="Ketik untuk mencari aplikasi, halaman, atau aksi..."
              class="w-full bg-transparent text-ink dark:text-white placeholder:text-muted dark:placeholder:text-slate-500 focus:outline-none font-medium text-base"
            />
            <kbd class="px-2 py-0.5 rounded-md bg-paper dark:bg-slate-800 border border-line dark:border-slate-700 text-xs font-semibold text-muted dark:text-slate-400">ESC</kbd>
          </div>

          <!-- Command Results List -->
          <div class="max-h-96 overflow-y-auto p-2 divide-y divide-line/30 dark:divide-slate-800">
            <div v-if="commands.length === 0" class="p-8 text-center text-muted dark:text-slate-400 text-sm">
              Tidak ada hasil untuk "<strong>{{ searchQuery }}</strong>"
            </div>

            <button
              v-for="(item, idx) in commands"
              :key="item.id"
              type="button"
              @mouseenter="selectedIndex = idx"
              @click="executeSelected"
              :class="[
                'w-full flex items-center justify-between gap-4 p-3 rounded-2xl text-left transition-all cursor-pointer',
                selectedIndex === idx ? 'bg-blue text-snow shadow-sm' : 'hover:bg-paper dark:hover:bg-slate-800 text-ink dark:text-slate-200',
              ]"
            >
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-sm truncate">{{ item.title }}</span>
                  <span
                    v-if="item.isLive"
                    :class="[
                      'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider',
                      selectedIndex === idx ? 'bg-snow/20 text-snow' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
                    ]"
                  >
                    Live
                  </span>
                </div>
                <p
                  :class="[
                    'text-xs truncate mt-0.5',
                    selectedIndex === idx ? 'text-blue-100' : 'text-muted dark:text-slate-400',
                  ]"
                >
                  {{ item.subtitle }}
                </p>
              </div>

              <span
                :class="[
                  'text-[10px] font-bold px-2 py-1 rounded-md shrink-0 uppercase tracking-wider',
                  selectedIndex === idx ? 'bg-snow/20 text-snow' : 'bg-paper dark:bg-slate-800 text-muted dark:text-slate-400',
                ]"
              >
                {{ item.category }}
              </span>
            </button>
          </div>

          <!-- Footer Tips -->
          <div class="px-5 py-2.5 border-t border-line/60 dark:border-slate-800 bg-paper/40 dark:bg-slate-800/40 flex items-center justify-between text-xs text-muted dark:text-slate-400">
            <span class="flex items-center gap-3">
              <span><kbd class="px-1.5 py-0.5 rounded bg-snow dark:bg-slate-800 border border-line dark:border-slate-700">↑</kbd> <kbd class="px-1.5 py-0.5 rounded bg-snow dark:bg-slate-800 border border-line dark:border-slate-700">↓</kbd> Navigasi</span>
              <span><kbd class="px-1.5 py-0.5 rounded bg-snow dark:bg-slate-800 border border-line dark:border-slate-700">↵</kbd> Buka</span>
            </span>
            <span>Ekosistem Madko</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
