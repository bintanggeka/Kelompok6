<template>
  <div class="pt-28 pb-20 bg-gradient-to-b from-[#EAF4FD] via-white to-white min-h-screen">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <RouterLink
        to="/paket"
        class="inline-flex items-center gap-2 text-sm font-bold text-[#146EBE] hover:underline mb-6"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Kembali ke Daftar Paket</span>
      </RouterLink>

      <!-- Not Found -->
      <div
        v-if="!trip"
        class="bg-white rounded-3xl p-12 text-center shadow-card border border-slate-100 space-y-4"
      >
        <h2 class="text-2xl font-extrabold text-[#0B3B68] font-display">
          Paket tidak ditemukan
        </h2>
        <p class="text-slate-500 text-sm">
          Paket yang Anda cari mungkin sudah dihapus atau ID tidak valid.
        </p>
        <RouterLink
          to="/paket"
          class="inline-flex px-6 py-3 rounded-full bg-[#146EBE] text-white font-bold text-sm"
        >
          Lihat Paket Lainnya
        </RouterLink>
      </div>

      <!-- Detail Card -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Left Photo & Description -->
        <div class="lg:col-span-7 space-y-6">
          <div class="relative rounded-3xl overflow-hidden shadow-card aspect-[16/10] bg-slate-100">
            <img
              :src="resolveImageUrl(trip)"
              :alt="trip.name"
              class="w-full h-full object-cover"
            />
            <span
              v-if="trip.tag"
              class="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-extrabold shadow-sm bg-[#F7C948] text-[#0B3B68]"
            >
              {{ trip.tag }}
            </span>
          </div>

          <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-5">
            <div>
              <h1 class="text-2xl sm:text-3xl font-black text-[#0B3B68] font-display">
                {{ trip.name }}
              </h1>
              <div class="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
                <span class="inline-flex items-center gap-1.5">
                  <MapPin class="w-4 h-4 text-[#146EBE]" />
                  {{ trip.destination }}
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <Calendar class="w-4 h-4 text-[#146EBE]" />
                  Durasi {{ trip.duration }}
                </span>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-5">
              <h2 class="text-base font-extrabold text-[#0B3B68] mb-2">Deskripsi Paket</h2>
              <p class="text-sm sm:text-[15px] text-slate-600 leading-relaxed whitespace-pre-line">
                {{ trip.description || 'Paket open trip seru bersama pemandu profesional TripNusa.' }}
              </p>
            </div>

            <div class="bg-sky-50/70 rounded-2xl p-4 border border-sky-100 flex items-start gap-3">
              <Navigation class="w-5 h-5 text-[#146EBE] shrink-0 mt-0.5" />
              <div>
                <h3 class="text-xs font-extrabold uppercase tracking-wide text-[#0B3B68]">
                  Titik Kumpul (Meeting Point)
                </h3>
                <p class="text-sm font-medium text-slate-700 mt-0.5">
                  {{ trip.meeting_point || 'Dikonfirmasi oleh Admin setelah pemesanan' }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Sticky Booking Summary -->
        <aside class="lg:col-span-5 lg:sticky lg:top-28 bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-100 space-y-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Harga Per Peserta
            </span>
            <div class="mt-1 flex items-baseline gap-1.5">
              <span class="text-3xl font-black text-[#146EBE] font-display">
                {{ formatRupiah(trip.price) }}
              </span>
              <span class="text-sm font-medium text-slate-500">/pax</span>
            </div>
          </div>

          <ul class="space-y-2.5 text-sm text-slate-600 border-y border-slate-100 py-4">
            <li class="flex items-center gap-2.5">
              <ShieldCheck class="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Pemandu perjalanan berpengalaman &amp; ramah</span>
            </li>
            <li class="flex items-center gap-2.5">
              <Users class="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Cocok untuk solo traveler, pasangan, maupun grup</span>
            </li>
            <li class="flex items-center gap-2.5">
              <MessageCircle class="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Konfirmasi cepat langsung via WhatsApp Admin</span>
            </li>
          </ul>

          <button
            type="button"
            @click="openBookingModal(trip)"
            class="w-full inline-flex items-center justify-center gap-2.5 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold py-4 px-6 rounded-full shadow-lg shadow-blue-900/15 transition-all cursor-pointer active:scale-95"
          >
            <MessageCircle class="w-5 h-5" />
            <span>Booking Trip Sekarang</span>
          </button>

          <p class="text-xs text-center text-slate-400">
            * Pemesanan akan tersimpan &amp; dilanjutkan ke WhatsApp Admin TripNusa.
          </p>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Navigation,
  ShieldCheck,
  Users,
  MessageCircle,
} from 'lucide-vue-next'
import {
  store,
  openBookingModal,
  formatRupiah,
  resolveImageUrl,
} from '../services/tripnusaStore'

const route = useRoute()

const trip = computed(() =>
  store.trips.find((t) => String(t.id) === String(route.params.id))
)
</script>
