<template>
  <div class="pt-28 pb-20 bg-gradient-to-b from-[#EAF4FD] via-white to-white min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <!-- Intro Hero -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-5">
          <span class="inline-block px-3.5 py-1 rounded-full bg-[#F7C948]/30 text-[#0B3B68] text-xs font-extrabold uppercase tracking-wider">
            Tentang TripNusa
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-[#0B3B68] font-display leading-tight">
            Explore More, Together Across Indonesia
          </h1>
          <p class="text-slate-600 text-base leading-relaxed">
            TripNusa adalah platform layanan informasi dan pemesanan Open Trip yang hadir untuk memudahkan siapa saja menjelajahi keindahan alam Nusantara tanpa ribet mengurus logistik sendiri.
          </p>
          <p class="text-slate-600 text-base leading-relaxed">
            Kami menghubungkan para traveler dengan jadwal keberangkatan terkurasi, titik kumpul yang jelas, pemandu lokal berpengalaman, serta proses pemesanan praktis yang terhubung langsung dengan admin via WhatsApp.
          </p>
          <div class="pt-2 flex flex-wrap gap-3">
            <RouterLink
              to="/paket"
              class="inline-flex items-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold px-6 py-3 rounded-full shadow-md transition-colors"
            >
              <span>Jelajahi Paket Trip</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
            <button
              type="button"
              @click="openBookingModal()"
              class="inline-flex items-center gap-2 bg-[#F7C948] hover:bg-[#efc039] text-[#0B3B68] font-extrabold px-6 py-3 rounded-full shadow-sm transition-colors cursor-pointer"
            >
              <MessageCircle class="w-4 h-4" />
              <span>Konsultasi Gratis</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
            <img
              src="/images/about-trip.jpg"
              alt="Tentang TripNusa"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <!-- 4 Core Pillars from MVP -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-sky-100 text-[#146EBE] flex items-center justify-center">
            <HeartHandshake class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-extrabold text-[#0B3B68] font-display">Pelayanan Terbaik</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Informasi paket lengkap, transparan, dan respon admin cepat dari persiapan hingga kepulangan.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-sky-100 text-[#146EBE] flex items-center justify-center">
            <ShieldCheck class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-extrabold text-[#0B3B68] font-display">Aman &amp; Terpercaya</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Rute perjalanan, armada transportasi, dan dokumentasi terverifikasi demi kenyamanan peserta.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-sky-100 text-[#146EBE] flex items-center justify-center">
            <Users class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-extrabold text-[#0B3B68] font-display">Guide Berpengalaman</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Didampingi tour leader ramah dan pemandu lokal yang paham medan serta budaya destinasi.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-sky-100 text-[#146EBE] flex items-center justify-center">
            <Tag class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-extrabold text-[#0B3B68] font-display">Harga Bersahabat</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Konsep open trip berbagi biaya sehingga Anda bisa berlibur ke destinasi impian dengan hemat.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  ArrowRight,
  MessageCircle,
  HeartHandshake,
  ShieldCheck,
  Users,
  Tag,
} from 'lucide-vue-next'
import { openBookingModal } from '../services/tripnusaStore'
</script>
