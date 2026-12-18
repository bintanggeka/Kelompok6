<template>
  <div class="pt-28 pb-20 bg-gradient-to-b from-[#EAF4FD] via-white to-white min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="max-w-2xl mb-8">
        <span class="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-[#146EBE] text-xs font-extrabold uppercase tracking-wider mb-3">
          Daftar Paket Wisata
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0B3B68] font-display">
          Paket Open Trip TripNusa
        </h1>
        <p class="text-slate-600 mt-2 text-sm sm:text-base">
          Temukan destinasi impian Anda di seluruh Indonesia dengan harga bersahabat dan itinerary terkurasi.
        </p>
      </div>

      <!-- Search & Filter Bar -->
      <div class="bg-white rounded-3xl shadow-card border border-slate-100 p-4 sm:p-5 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div class="md:col-span-5 relative">
            <Search class="w-4 h-4 text-[#146EBE] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              v-model="keyword"
              type="text"
              placeholder="Cari nama paket atau destinasi (misal: Bromo, Papua)..."
              class="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#146EBE]/25 focus:border-[#146EBE]"
            />
          </div>

          <div class="md:col-span-3">
            <select
              v-model="selectedDestination"
              class="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/25"
            >
              <option value="">Semua Destinasi</option>
              <option v-for="dest in destinations" :key="dest" :value="dest">
                {{ dest }}
              </option>
            </select>
          </div>

          <div class="md:col-span-2">
            <input
              v-model="travelDate"
              type="date"
              aria-label="Tanggal keberangkatan"
              class="w-full px-3 py-2.5 rounded-2xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/25"
            />
          </div>

          <div class="md:col-span-2">
            <button
              type="button"
              @click="resetFilters"
              class="w-full py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        </div>

        <p
          v-if="travelDate || participantsParam"
          class="mt-3 text-xs text-slate-500 flex items-center gap-1.5"
        >
          <Info class="w-3.5 h-3.5 text-[#146EBE] shrink-0" />
          <span>
            Menampilkan paket untuk
            <strong v-if="participantsParam">{{ participantsParam }} peserta</strong>
            <span v-if="travelDate"> pada tanggal <strong>{{ travelDate }}</strong></span>.
            Jadwal &amp; kuota final akan dikonfirmasi Admin melalui WhatsApp.
          </span>
        </p>
      </div>

      <!-- Results Count -->
      <div class="flex items-center justify-between mb-6">
        <p class="text-sm text-slate-600 font-medium">
          Menampilkan <strong class="text-[#0B3B68]">{{ filteredTrips.length }}</strong> paket perjalanan
        </p>
      </div>

      <!-- Empty State -->
      <div
        v-if="filteredTrips.length === 0"
        class="bg-white rounded-3xl border border-slate-100 shadow-card p-12 text-center space-y-4"
      >
        <div class="w-14 h-14 mx-auto rounded-full bg-sky-50 text-[#146EBE] flex items-center justify-center">
          <Compass class="w-7 h-7" />
        </div>
        <h3 class="text-lg font-bold text-[#0B3B68]">Paket wisata tidak ditemukan</h3>
        <p class="text-sm text-slate-500 max-w-md mx-auto">
          Tidak ada paket yang cocok dengan kata kunci "{{ keyword }}". Coba gunakan kata kunci lain atau lihat semua paket.
        </p>
        <button
          type="button"
          @click="resetFilters"
          class="px-5 py-2.5 rounded-full bg-[#146EBE] text-white text-sm font-bold cursor-pointer"
        >
          Tampilkan Semua Paket
        </button>
      </div>

      <!-- Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <TripCard v-for="trip in filteredTrips" :key="trip.id" :trip="trip" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, Info, Compass } from 'lucide-vue-next'
import TripCard from '../components/TripCard.vue'
import { store } from '../services/tripnusaStore'

const route = useRoute()
const router = useRouter()

const keyword = ref(String(route.query.q || ''))
const selectedDestination = ref('')
const travelDate = ref(String(route.query.date || ''))
const participantsParam = ref(route.query.participants ? Number(route.query.participants) : null)

watch(
  () => route.query,
  (q) => {
    if (q.q !== undefined) keyword.value = String(q.q || '')
    if (q.date !== undefined) travelDate.value = String(q.date || '')
    if (q.participants !== undefined) {
      participantsParam.value = q.participants ? Number(q.participants) : null
    }
  }
)

const destinations = computed(() => {
  const set = new Set()
  store.trips.forEach((t) => {
    if (t.destination) set.add(t.destination)
  })
  return Array.from(set)
})

const filteredTrips = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const dest = selectedDestination.value.trim().toLowerCase()

  return store.trips.filter((trip) => {
    const matchKeyword =
      !kw ||
      trip.name.toLowerCase().includes(kw) ||
      trip.destination.toLowerCase().includes(kw) ||
      (trip.description || '').toLowerCase().includes(kw)

    const matchDest = !dest || trip.destination.toLowerCase() === dest
    return matchKeyword && matchDest
  })
})

function resetFilters() {
  keyword.value = ''
  selectedDestination.value = ''
  travelDate.value = ''
  participantsParam.value = null
  router.replace({ path: '/paket' })
}
</script>
