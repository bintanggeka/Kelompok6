<template>
  <div>
    <!-- HERO SECTION -->
    <section class="relative pt-24 pb-28 sm:pt-32 sm:pb-36 overflow-hidden bg-gradient-to-br from-[#DDF0FC] via-[#E8F5FE] to-[#CEE8FA]">
      <!-- Hero Background Image anchored to the right -->
      <div class="absolute inset-0">
        <img
          src="/images/hero-traveler.jpg"
          alt="Jelajahi Indonesia Bersama TripNusa"
          class="w-full h-full object-cover object-right-center sm:object-center"
        />
        <!-- Soft sky gradient overlay on the left for crisp text readability -->
        <div
          class="absolute inset-0 bg-gradient-to-r from-[#E6F4FD]/95 via-[#E6F4FD]/75 to-transparent sm:w-3/4"
        />
        <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/50 to-transparent" />
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-xl">
          <!-- Headline with yellow sunburst accent -->
          <div class="relative inline-block">
            <svg
              class="hidden sm:block absolute -top-4 -right-9 w-9 h-9 text-[#F7C948]"
              viewBox="0 0 40 40"
              fill="none"
            >
              <path d="M8 22L16 12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <path d="M16 26L30 20" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <path d="M18 33L30 33" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
            <h1 class="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#0B3B68] font-display leading-[1.12] tracking-tight">
              Jelajahi Indonesia Bersama TripNusa!
            </h1>
          </div>

          <p class="mt-4 text-base sm:text-lg text-[#1C4872] font-medium leading-relaxed max-w-md">
            Open Trip seru, harga bersahabat, dan pengalaman tak terlupakan!
          </p>

          <!-- Paper plane dashed trail decoration -->
          <div class="mt-7 flex items-center gap-5">
            <RouterLink
              to="/paket"
              class="inline-flex items-center gap-2.5 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg shadow-blue-900/20 transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>Lihat Paket Trip</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>

            <!-- Paper plane SVG -->
            <svg
              class="hidden sm:block w-36 h-12 text-[#0B3B68]/65 -mt-4"
              viewBox="0 0 150 50"
              fill="none"
            >
              <path
                d="M4 36C36 44 68 42 108 18"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="5 5"
                stroke-linecap="round"
              />
              <path
                d="M112 12L134 10L119 25L118 18L112 12Z"
                fill="white"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- FLOATING SEARCH BAR SECTION -->
    <section class="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-11">
      <form
        @submit.prevent="handleSearch"
        class="bg-white rounded-3xl sm:rounded-full shadow-search border border-slate-100 p-3 sm:p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center"
      >
        <!-- Destination -->
        <div class="lg:col-span-4 flex items-center gap-3 px-4 py-2.5 bg-slate-50/80 sm:bg-transparent rounded-2xl sm:rounded-full sm:border-r border-slate-200/80">
          <MapPin class="w-5 h-5 text-[#146EBE] shrink-0" />
          <div class="w-full">
            <input
              v-model="search.query"
              type="text"
              list="destinasi-options"
              placeholder="Pilih Destinasi"
              class="w-full bg-transparent text-sm font-semibold text-[#0B3B68] placeholder:text-slate-500 focus:outline-none"
            />
            <datalist id="destinasi-options">
              <option v-for="dest in destinationOptions" :key="dest" :value="dest" />
            </datalist>
          </div>
        </div>

        <!-- Travel Date -->
        <div class="lg:col-span-3 flex items-center gap-3 px-4 py-2.5 bg-slate-50/80 sm:bg-transparent rounded-2xl sm:rounded-full sm:border-r border-slate-200/80">
          <Calendar class="w-5 h-5 text-[#146EBE] shrink-0" />
          <input
            v-model="search.date"
            type="date"
            aria-label="Pilih Tanggal"
            class="w-full bg-transparent text-sm font-semibold text-[#0B3B68] focus:outline-none cursor-pointer"
          />
        </div>

        <!-- Participants -->
        <div class="lg:col-span-3 flex items-center gap-3 px-4 py-2.5 bg-slate-50/80 sm:bg-transparent rounded-2xl sm:rounded-full">
          <Users class="w-5 h-5 text-[#146EBE] shrink-0" />
          <select
            v-model.number="search.participants"
            aria-label="Jumlah Peserta"
            class="w-full bg-transparent text-sm font-semibold text-[#0B3B68] focus:outline-none cursor-pointer"
          >
            <option :value="1">1 Peserta</option>
            <option :value="2">2 Peserta</option>
            <option :value="3">3 Peserta</option>
            <option :value="4">4 Peserta</option>
            <option :value="5">5+ Peserta</option>
          </select>
        </div>

        <!-- Search CTA -->
        <div class="lg:col-span-2">
          <button
            type="submit"
            class="w-full inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold text-sm py-3.5 px-5 rounded-2xl sm:rounded-full shadow-md transition-all cursor-pointer active:scale-95"
          >
            <Search class="w-4 h-4" />
            <span>Cari Trip</span>
          </button>
        </div>
      </form>
    </section>

    <!-- PAKET OPEN TRIP FAVORIT -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div class="relative inline-flex items-center gap-2">
            <svg class="w-6 h-6 text-[#F7C948] -ml-2 -mt-4 shrink-0" viewBox="0 0 32 32" fill="none">
              <path d="M20 26L14 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              <path d="M12 24L4 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              <path d="M26 20L26 10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
            </svg>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B3B68] font-display">
              Paket Open Trip Favorit
            </h2>
          </div>
          <p class="text-sm sm:text-base text-slate-600 mt-1 ml-5">
            Destinasi terbaik, pengalaman luar biasa!
          </p>
        </div>

        <RouterLink
          to="/paket"
          class="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-bold text-[#0B3B68] hover:border-[#146EBE] hover:text-[#146EBE] transition-colors bg-white"
        >
          <span>Lihat Semua Paket</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <TripCard v-for="trip in featuredTrips" :key="trip.id" :trip="trip" />
      </div>
    </section>

    <!-- KENAPA PILIH TRIPNUSA? -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="relative rounded-[32px] bg-gradient-to-r from-[#E6F2FC] via-[#EAF4FD] to-[#DDEEFB] p-6 sm:p-10 lg:p-12 overflow-hidden border border-sky-100">
        <!-- Subtle background wave -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <!-- Left Photo Collage -->
          <div class="lg:col-span-4 relative flex justify-center">
            <div class="relative w-64 sm:w-72">
              <!-- Back tilted photo -->
              <div class="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-white p-1.5 shadow-md rotate-3 opacity-90 overflow-hidden">
                <img
                  src="/images/gallery-hike.jpg"
                  alt="Perjalanan TripNusa"
                  class="w-full h-full object-cover rounded-xl"
                />
              </div>
              <!-- Front tilted photo -->
              <div class="relative rounded-2xl bg-white p-2 shadow-xl -rotate-3">
                <img
                  src="/images/about-trip.jpg"
                  alt="Kenapa Pilih TripNusa"
                  class="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
              <!-- Camera badge -->
              <div class="absolute -top-3 -right-4 bg-white p-2.5 rounded-2xl shadow-md rotate-12 text-[#0B3B68]">
                <Camera class="w-6 h-6" />
              </div>
              <!-- Yellow sparks -->
              <svg class="absolute -top-4 left-6 w-7 h-7 text-[#F7C948]" viewBox="0 0 32 32" fill="none">
                <path d="M16 24V10M8 22L4 14M24 22L28 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              </svg>
            </div>
          </div>

          <!-- Center Text -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B3B68] font-display leading-tight">
              Kenapa Pilih TripNusa?
            </h2>
            <p class="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Karena kami hadir untuk menemani setiap perjalananmu dengan pelayanan terbaik, guide berpengalaman, dan harga yang ramah di kantong.
            </p>
            <div class="pt-1">
              <RouterLink
                to="/tentang"
                class="inline-flex items-center gap-2 bg-[#F7C948] hover:bg-[#efc039] text-[#0B3B68] font-extrabold text-sm px-6 py-3 rounded-full shadow-sm transition-all hover:scale-[1.02]"
              >
                <span>Tentang Kami</span>
                <ArrowRight class="w-4 h-4" />
              </RouterLink>
            </div>
          </div>

          <!-- Right 3 Feature Badges -->
          <div class="lg:col-span-4 grid grid-cols-3 gap-3 sm:gap-4 text-center">
            <div class="flex flex-col items-center gap-2.5">
              <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-sm flex items-center justify-center border border-sky-100">
                <div class="w-11 h-11 rounded-full bg-sky-100 text-[#146EBE] flex items-center justify-center">
                  <ShieldCheck class="w-6 h-6" />
                </div>
              </div>
              <span class="text-xs sm:text-sm font-bold text-[#0B3B68] leading-tight">
                Aman<br />&amp; Terpercaya
              </span>
            </div>

            <div class="flex flex-col items-center gap-2.5">
              <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-sm flex items-center justify-center border border-sky-100">
                <div class="w-11 h-11 rounded-full bg-sky-100 text-[#146EBE] flex items-center justify-center">
                  <Users class="w-6 h-6" />
                </div>
              </div>
              <span class="text-xs sm:text-sm font-bold text-[#0B3B68] leading-tight">
                Guide<br />Berpengalaman
              </span>
            </div>

            <div class="flex flex-col items-center gap-2.5">
              <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-sm flex items-center justify-center border border-sky-100">
                <div class="w-11 h-11 rounded-full bg-sky-100 text-[#146EBE] flex items-center justify-center">
                  <Tag class="w-6 h-6" />
                </div>
              </div>
              <span class="text-xs sm:text-sm font-bold text-[#0B3B68] leading-tight">
                Harga<br />Bersahabat
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- GALERI PERJALANAN -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div class="relative inline-flex items-center gap-2">
            <svg class="w-6 h-6 text-[#F7C948] -ml-2 -mt-4 shrink-0" viewBox="0 0 32 32" fill="none">
              <path d="M20 26L14 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              <path d="M12 24L4 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              <path d="M26 20L26 10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
            </svg>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B3B68] font-display">
              Galeri Perjalanan
            </h2>
          </div>
          <p class="text-sm sm:text-base text-slate-600 mt-1 ml-5">
            Lihat keseruan trip bersama TripNusa!
          </p>
        </div>

        <RouterLink
          to="/galeri"
          class="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-bold text-[#0B3B68] hover:border-[#146EBE] hover:text-[#146EBE] transition-colors bg-white"
        >
          <span>Lihat Galeri</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <button
          v-for="item in previewGallery"
          :key="item.id"
          type="button"
          @click="openLightbox(item)"
          class="group relative aspect-[16/10] rounded-2xl overflow-hidden shadow-card bg-slate-100 cursor-pointer focus:outline-none"
        >
          <img
            :src="resolveImageUrl(item)"
            :alt="item.caption"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 text-left">
            <span class="text-xs text-white font-medium line-clamp-2">{{ item.caption }}</span>
          </div>
        </button>
      </div>
    </section>

    <!-- KATA MEREKA (TESTIMONI) -->
    <section class="relative overflow-hidden bg-gradient-to-b from-white to-[#EEF6FD] py-14">
      <!-- Subtle mountain background decoration -->
      <svg
        class="pointer-events-none absolute right-0 bottom-0 w-[520px] h-[220px] text-[#CBE4F9]/55"
        viewBox="0 0 520 220"
        fill="currentColor"
      >
        <path d="M60 220L210 50L315 155L395 85L520 220H60Z" />
      </svg>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div class="relative inline-flex items-center gap-2">
              <svg class="w-6 h-6 text-[#F7C948] -ml-2 -mt-4 shrink-0" viewBox="0 0 32 32" fill="none">
                <path d="M20 26L14 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
                <path d="M12 24L4 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
                <path d="M26 20L26 10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
              </svg>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0B3B68] font-display">
                Kata Mereka
              </h2>
            </div>
            <p class="text-sm sm:text-base text-slate-600 mt-1 ml-5">
              Pengalaman seru, cerita tak terlupakan!
            </p>
          </div>

          <RouterLink
            to="/testimoni"
            class="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-bold text-[#0B3B68] hover:border-[#146EBE] hover:text-[#146EBE] transition-colors bg-white"
          >
            <span>Lihat Testimoni</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <!-- Testimonial Card -->
          <div
            v-if="activeTestimonial"
            class="w-full max-w-xl bg-white rounded-3xl shadow-card border border-slate-100 p-6 sm:p-7 flex items-center gap-5"
          >
            <div class="w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 bg-sky-100 border-2 border-sky-200 flex items-center justify-center">
              <img
                v-if="activeTestimonial.avatar"
                :src="activeTestimonial.avatar"
                :alt="activeTestimonial.name"
                class="w-full h-full object-cover"
              />
              <span v-else class="text-2xl font-extrabold text-[#146EBE] font-display">
                {{ activeTestimonial.name.charAt(0) }}
              </span>
            </div>

            <div class="space-y-2">
              <p class="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-medium">
                "{{ activeTestimonial.quote }}"
              </p>
              <div class="text-xs sm:text-sm text-[#0B3B68] font-bold">
                – {{ activeTestimonial.name }},
                <span class="font-normal italic text-slate-500">
                  {{ activeTestimonial.role || 'Peserta Trip' }} · {{ activeTestimonial.trip }}
                </span>
              </div>
            </div>
          </div>

          <!-- Carousel Controls -->
          <div class="flex items-center gap-4 self-end md:self-center">
            <div class="flex items-center gap-2">
              <button
                v-for="(t, idx) in store.testimonials"
                :key="t.id"
                type="button"
                @click="testiIndex = idx"
                :aria-label="`Testimoni ${idx + 1}`"
                class="h-2.5 rounded-full transition-all cursor-pointer"
                :class="
                  idx === testiIndex
                    ? 'w-6 bg-[#146EBE]'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                "
              />
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="prevTestimonial"
                aria-label="Testimoni sebelumnya"
                class="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#146EBE] text-[#0B3B68] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft class="w-5 h-5" />
              </button>
              <button
                type="button"
                @click="nextTestimonial"
                aria-label="Testimoni berikutnya"
                class="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#146EBE] text-[#0B3B68] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Search,
  Camera,
  ShieldCheck,
  Tag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'
import TripCard from '../components/TripCard.vue'
import { store, openLightbox, resolveImageUrl } from '../services/tripnusaStore'

const router = useRouter()

const search = ref({
  query: '',
  date: '',
  participants: 2,
})

const testiIndex = ref(0)

const featuredTrips = computed(() => store.trips.slice(0, 4))
const previewGallery = computed(() => store.galleries.slice(0, 5))

const destinationOptions = computed(() => {
  const set = new Set()
  store.trips.forEach((t) => {
    if (t.destination) set.add(t.destination)
    if (t.name) set.add(t.name)
  })
  return Array.from(set)
})

const activeTestimonial = computed(() => {
  if (!store.testimonials.length) return null
  return store.testimonials[testiIndex.value % store.testimonials.length]
})

function nextTestimonial() {
  if (!store.testimonials.length) return
  testiIndex.value = (testiIndex.value + 1) % store.testimonials.length
}

function prevTestimonial() {
  if (!store.testimonials.length) return
  testiIndex.value =
    (testiIndex.value - 1 + store.testimonials.length) % store.testimonials.length
}

function handleSearch() {
  router.push({
    path: '/paket',
    query: {
      q: search.value.query || undefined,
      date: search.value.date || undefined,
      participants: search.value.participants || undefined,
    },
  })
}
</script>
