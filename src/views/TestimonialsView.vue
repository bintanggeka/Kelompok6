<template>
  <div class="pt-28 pb-20 bg-gradient-to-b from-[#EAF4FD] via-white to-white min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mb-10">
        <span class="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-[#146EBE] text-xs font-extrabold uppercase tracking-wider mb-3">
          Kata Mereka
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0B3B68] font-display">
          Testimoni Peserta TripNusa
        </h1>
        <p class="text-slate-600 mt-2 text-sm sm:text-base">
          Cerita nyata dan pengalaman berkesan dari para sahabat perjalanan yang telah menjelajah bersama kami.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="item in store.testimonials"
          :key="item.id"
          class="bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-100 flex items-start gap-5"
        >
          <div class="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-sky-100 border-2 border-sky-200 flex items-center justify-center">
            <img
              v-if="item.avatar"
              :src="item.avatar"
              :alt="item.name"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-xl font-extrabold text-[#146EBE] font-display">
              {{ item.name.charAt(0) }}
            </span>
          </div>
          <div class="space-y-3">
            <div class="flex items-center gap-1 text-[#F7C948]">
              <Star v-for="n in 5" :key="n" class="w-4 h-4 fill-current" />
            </div>
            <p class="text-slate-700 text-sm sm:text-[15px] leading-relaxed font-medium">
              "{{ item.quote }}"
            </p>
            <div class="pt-1">
              <p class="text-sm font-extrabold text-[#0B3B68]">{{ item.name }}</p>
              <p class="text-xs text-slate-500">
                {{ item.role || 'Peserta Trip' }} · <span class="text-[#146EBE] font-semibold">{{ item.trip }}</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Star } from 'lucide-vue-next'
import { store } from '../services/tripnusaStore'
</script>
