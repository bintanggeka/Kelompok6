<template>
  <footer class="relative bg-[#0B3B68] text-white overflow-hidden">
    <!-- Subtle mountain silhouette background on bottom right -->
    <svg
      class="pointer-events-none absolute right-0 bottom-0 w-[460px] h-[220px] opacity-15"
      viewBox="0 0 460 220"
      fill="none"
    >
      <path d="M40 220L180 60L280 165L350 95L460 220H40Z" fill="#67C3F3" />
      <path
        d="M80 210C180 175 290 190 385 155"
        stroke="white"
        stroke-width="2"
        stroke-dasharray="5 5"
      />
      <path d="M392 146L415 152L399 167L402 156L392 146Z" fill="white" />
    </svg>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
        <!-- Col 1: Brand -->
        <div class="lg:col-span-3 space-y-3">
          <RouterLink to="/" class="inline-flex items-center gap-3">
            <svg class="w-11 h-11" viewBox="0 0 64 52" fill="none">
              <circle cx="24" cy="14" r="6" fill="#F7C948" />
              <path d="M4 44L22 18L34 34L44 21L60 44H4Z" fill="#FFFFFF" />
              <path d="M22 18L14 30L21 27L25 32L31 28L22 18Z" fill="#89CFF0" />
              <path
                d="M6 46C18 41 36 40 58 45"
                stroke="#F7C948"
                stroke-width="3.5"
                stroke-linecap="round"
              />
            </svg>
            <div>
              <span class="block text-2xl font-extrabold font-display tracking-tight">
                TripNusa
              </span>
              <span class="block text-xs text-sky-200">
                Explore More, Together
              </span>
            </div>
          </RouterLink>
          <p class="text-sm text-sky-100/80 leading-relaxed pt-1">
            Platform informasi &amp; pemesanan Open Trip terpercaya untuk menjelajahi keindahan Nusantara.
          </p>
        </div>

        <!-- Col 2: Quick Link -->
        <div class="lg:col-span-2">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Quick Link
          </h4>
          <ul class="space-y-2.5 text-sm text-sky-100/85">
            <li><RouterLink to="/" class="hover:text-[#F7C948] transition-colors">Beranda</RouterLink></li>
            <li><RouterLink to="/paket" class="hover:text-[#F7C948] transition-colors">Paket Trip</RouterLink></li>
            <li><RouterLink to="/galeri" class="hover:text-[#F7C948] transition-colors">Galeri</RouterLink></li>
            <li><RouterLink to="/testimoni" class="hover:text-[#F7C948] transition-colors">Testimoni</RouterLink></li>
            <li><RouterLink to="/tentang" class="hover:text-[#F7C948] transition-colors">Tentang Kami</RouterLink></li>
            <li><RouterLink to="/admin" class="hover:text-[#F7C948] transition-colors">Admin Dashboard</RouterLink></li>
          </ul>
        </div>

        <!-- Col 3: Kontak Kami -->
        <div class="lg:col-span-3">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Kontak Kami
          </h4>
          <ul class="space-y-3 text-sm text-sky-100/90">
            <li>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-2.5 hover:text-[#F7C948] transition-colors"
              >
                <Phone class="w-4 h-4 text-sky-300" />
                <span>0812-3456-7890</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@tripnusa.id"
                class="inline-flex items-center gap-2.5 hover:text-[#F7C948] transition-colors"
              >
                <Mail class="w-4 h-4 text-sky-300" />
                <span>hello@tripnusa.id</span>
              </a>
            </li>
          </ul>

          <div class="flex items-center gap-3 mt-5">
            <a
              href="#instagram"
              @click.prevent="showToast('Ikuti Instagram @tripnusa.id untuk update trip terbaru!')"
              aria-label="Instagram"
              class="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Instagram class="w-4 h-4" />
            </a>
            <a
              href="#tiktok"
              @click.prevent="showToast('Ikuti TikTok @tripnusa.id untuk keseruan perjalanan kami!')"
              aria-label="TikTok"
              class="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Music2 class="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener"
              aria-label="WhatsApp"
              class="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <MessageCircle class="w-4 h-4" />
            </a>
            <a
              href="#globe"
              @click.prevent="showToast('Website resmi TripNusa — Open Trip & Travel Indonesia.')"
              aria-label="Website"
              class="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Globe class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Col 4: Newsletter -->
        <div class="lg:col-span-4">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white mb-2">
            Tetap Terhubung!
          </h4>
          <p class="text-sm text-sky-100/80 mb-4 leading-relaxed">
            Dapatkan informasi terbaru seputar promo dan trip menarik lainnya.
          </p>
          <form @submit.prevent="subscribeNewsletter" class="flex items-center bg-white rounded-full p-1 shadow-md max-w-sm">
            <input
              v-model="email"
              type="email"
              required
              placeholder="Masukkan email Anda"
              class="flex-1 bg-transparent px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none min-w-0"
            />
            <button
              type="submit"
              class="w-9 h-9 rounded-full bg-[#146EBE] hover:bg-[#0F599D] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              aria-label="Langganan Newsletter"
            >
              <Send class="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sky-200/75">
        <p>&copy; 2025 TripNusa. All rights reserved.</p>
        <p>Dibangun dengan Vue.js &amp; PocketBase — MVP Open Trip Indonesia</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { Phone, Mail, Instagram, Music2, MessageCircle, Globe, Send } from 'lucide-vue-next'
import { showToast } from '../services/tripnusaStore'

const email = ref('')

function subscribeNewsletter() {
  if (!email.value.trim()) return
  showToast(`Terima kasih! Promo TripNusa akan dikirim ke ${email.value}`)
  email.value = ''
}
</script>
