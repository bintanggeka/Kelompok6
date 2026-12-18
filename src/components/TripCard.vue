<template>
  <article
    class="bg-white rounded-2xl overflow-hidden shadow-card border border-slate-100 trip-card-hover flex flex-col h-full group cursor-pointer"
    @click="goToDetail"
  >
    <!-- Image wrapper -->
    <div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
      <img
        :src="imageSrc"
        :alt="trip.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <span
        v-if="trip.tag"
        class="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow-sm"
        :class="
          trip.tag.toLowerCase().includes('best')
            ? 'bg-[#F7C948] text-[#0B3B68]'
            : 'bg-white/95 text-[#0B3B68]'
        "
      >
        {{ trip.tag }}
      </span>
    </div>

    <!-- Content -->
    <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
      <div>
        <h3 class="text-base sm:text-lg font-extrabold text-[#0B3B68] font-display leading-snug line-clamp-1 group-hover:text-[#146EBE] transition-colors">
          {{ trip.name }}
        </h3>

        <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
          <span class="inline-flex items-center gap-1">
            <MapPin class="w-3.5 h-3.5 text-[#146EBE]" />
            {{ trip.destination }}
          </span>
          <span class="inline-flex items-center gap-1">
            <Calendar class="w-3.5 h-3.5 text-[#146EBE]" />
            {{ trip.duration }}
          </span>
        </div>
      </div>

      <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <span class="text-lg font-extrabold text-[#146EBE] font-display">
            {{ formatRupiah(trip.price) }}
          </span>
          <span class="text-xs text-slate-400 font-medium"> /pax</span>
        </div>

        <button
          type="button"
          @click.stop="goToDetail"
          aria-label="Lihat detail paket"
          class="w-9 h-9 rounded-full bg-[#146EBE] group-hover:bg-[#0F599D] text-white flex items-center justify-center transition-all shadow-sm cursor-pointer group-hover:translate-x-0.5"
        >
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { MapPin, Calendar, ArrowRight } from 'lucide-vue-next'
import { formatRupiah, resolveImageUrl } from '../services/tripnusaStore'

const props = defineProps({
  trip: {
    type: Object,
    required: true,
  },
})

const router = useRouter()

const imageSrc = computed(() => resolveImageUrl(props.trip))

function goToDetail() {
  router.push(`/paket/${props.trip.id}`)
}
</script>
