<template>
  <div class="pt-28 pb-20 bg-gradient-to-b from-[#EAF4FD] via-white to-white min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mb-10">
        <span class="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-[#146EBE] text-xs font-extrabold uppercase tracking-wider mb-3">
          Dokumentasi
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0B3B68] font-display">
          Galeri Perjalanan TripNusa
        </h1>
        <p class="text-slate-600 mt-2 text-sm sm:text-base">
          Momen kebersamaan, tawa, dan keindahan alam Nusantara yang berhasil kami abadikan bersama peserta open trip.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          v-for="item in store.galleries"
          :key="item.id"
          type="button"
          @click="openLightbox(item)"
          class="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-card bg-slate-100 text-left cursor-pointer"
        >
          <img
            :src="resolveImageUrl(item)"
            :alt="item.caption"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent flex items-end p-5">
            <p class="text-sm font-semibold text-white leading-snug">
              {{ item.caption }}
            </p>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { store, openLightbox, resolveImageUrl } from '../services/tripnusaStore'
</script>
