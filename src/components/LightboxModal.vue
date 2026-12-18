<template>
  <Teleport to="body">
    <div
      v-if="store.lightbox.isOpen && store.lightbox.item"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
      @click.self="closeLightbox"
    >
      <button
        type="button"
        @click="closeLightbox"
        class="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Tutup foto"
      >
        <X class="w-5 h-5" />
      </button>

      <div class="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl">
        <img
          :src="resolveImageUrl(store.lightbox.item)"
          :alt="store.lightbox.item.caption"
          class="w-full max-h-[75vh] object-cover bg-slate-900"
        />
        <div class="p-4 sm:p-5 bg-white flex items-center justify-between gap-4">
          <p class="text-sm sm:text-base font-semibold text-[#0B3B68]">
            {{ store.lightbox.item.caption }}
          </p>
          <span class="text-xs font-bold text-[#146EBE] shrink-0">TripNusa Gallery</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { X } from 'lucide-vue-next'
import { store, closeLightbox, resolveImageUrl } from '../services/tripnusaStore'
</script>
