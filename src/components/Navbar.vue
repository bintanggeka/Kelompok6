<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
      scrolled || !transparentHero
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
        : 'bg-transparent',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-18 sm:h-20">
        <!-- Brand Logo -->
        <RouterLink to="/" class="flex items-center gap-2.5 group shrink-0">
          <svg
            class="w-10 h-10 transition-transform duration-200 group-hover:scale-105"
            viewBox="0 0 64 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- Sun accent -->
            <circle cx="24" cy="14" r="6.5" fill="#F7C948" />
            <path
              d="M24 3V6M14 7L16.5 9.5M34 7L31.5 9.5"
              stroke="#F7C948"
              stroke-width="2.5"
              stroke-linecap="round"
            />
            <!-- Mountains -->
            <path
              d="M4 44L22 18L34 34L44 21L60 44H4Z"
              fill="#0B3B68"
            />
            <path
              d="M22 18L14 30L21 27L25 32L31 28L22 18Z"
              fill="#38A3E0"
            />
            <path
              d="M44 21L36 31L42 29L46 33L51 30L44 21Z"
              fill="#67C3F3"
            />
            <!-- Yellow Swoosh -->
            <path
              d="M6 46C18 41 36 40 58 45"
              stroke="#F7C948"
              stroke-width="3.5"
              stroke-linecap="round"
            />
          </svg>
          <div class="leading-tight">
            <span class="block text-xl font-extrabold tracking-tight text-[#0B3B68] font-display">
              TripNusa
            </span>
            <span class="block text-[11px] font-semibold text-slate-600 -mt-0.5">
              Open Trip &amp; Travel
            </span>
          </div>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-7">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="relative py-2 text-[15px] font-semibold transition-colors"
            :class="
              isActive(item.to)
                ? 'text-[#0B3B68]'
                : 'text-slate-600 hover:text-[#146EBE]'
            "
          >
            {{ item.label }}
            <span
              v-if="isActive(item.to)"
              class="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[#146EBE]"
            />
          </RouterLink>
        </nav>

        <!-- CTA + Mobile Menu Button -->
        <div class="flex items-center gap-3">
          <button
            type="button"
            @click="openBookingModal()"
            class="hidden sm:inline-flex items-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-md shadow-blue-900/15 transition-all cursor-pointer active:scale-95"
          >
            <MessageCircle class="w-4 h-4 fill-current" />
            <span>Booking Sekarang</span>
          </button>

          <button
            type="button"
            @click="mobileOpen = !mobileOpen"
            class="md:hidden p-2 rounded-xl text-[#0B3B68] hover:bg-sky-100/70 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            <X v-if="mobileOpen" class="w-6 h-6" />
            <Menu v-else class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div
      v-if="mobileOpen"
      class="md:hidden bg-white border-t border-slate-100 shadow-lg px-4 py-4 space-y-2"
    >
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        @click="mobileOpen = false"
        class="block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        :class="
          isActive(item.to)
            ? 'bg-sky-50 text-[#146EBE]'
            : 'text-slate-700 hover:bg-slate-50'
        "
      >
        {{ item.label }}
      </RouterLink>
      <RouterLink
        to="/admin"
        @click="mobileOpen = false"
        class="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50"
      >
        Dashboard Admin
      </RouterLink>
      <button
        type="button"
        @click="
          mobileOpen = false;
          openBookingModal();
        "
        class="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white text-sm font-bold px-5 py-3 rounded-full shadow-sm cursor-pointer"
      >
        <MessageCircle class="w-4 h-4 fill-current" />
        <span>Booking Sekarang</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, MessageCircle } from 'lucide-vue-next'
import { openBookingModal } from '../services/tripnusaStore'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)

const transparentHero = computed(() => route.path === '/')

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Paket Trip', to: '/paket' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Testimoni', to: '/testimoni' },
  { label: 'Tentang Kami', to: '/tentang' },
]

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function handleScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
