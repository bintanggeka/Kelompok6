<template>
  <Teleport to="body">
    <div
      v-if="store.bookingModal.isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="closeBookingModal"
    >
      <div
        class="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto border border-slate-100"
      >
        <!-- Header -->
        <div class="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div>
            <h3 class="text-xl font-extrabold text-[#0B3B68] font-display">
              Formulir Pemesanan Trip
            </h3>
            <p class="text-xs text-slate-500 mt-0.5">
              Isi data diri Anda, lalu lanjutkan konfirmasi via WhatsApp.
            </p>
          </div>
          <button
            type="button"
            @click="closeBookingModal"
            class="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Success Confirmation State -->
        <div v-if="submittedResult" class="p-6 sm:p-8 text-center space-y-5">
          <div class="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 class="w-9 h-9" />
          </div>
          <div>
            <h4 class="text-xl font-extrabold text-[#0B3B68] font-display">
              Data Pemesanan Tercatat!
            </h4>
            <p class="text-sm text-slate-600 mt-2 leading-relaxed">
              {{
                submittedResult.savedToPb
                  ? 'Pemesanan Anda berhasil disimpan ke server PocketBase. Silakan klik tombol di bawah untuk konfirmasi langsung dengan Admin via WhatsApp.'
                  : 'Data pemesanan Anda telah dicatat. Silakan klik tombol di bawah untuk melanjutkan konfirmasi pemesanan dengan Admin TripNusa melalui WhatsApp.'
              }}
            </p>
          </div>

          <div class="bg-sky-50/70 rounded-2xl p-4 text-left text-sm space-y-1.5 border border-sky-100">
            <div class="flex justify-between">
              <span class="text-slate-500">Paket:</span>
              <span class="font-bold text-[#0B3B68]">{{ submittedResult.booking.trip_name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Nama:</span>
              <span class="font-semibold text-slate-800">{{ submittedResult.booking.name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">WhatsApp:</span>
              <span class="font-semibold text-slate-800">{{ submittedResult.booking.phone }}</span>
            </div>
            <div v-if="submittedResult.booking.participants" class="flex justify-between">
              <span class="text-slate-500">Peserta:</span>
              <span class="font-semibold text-slate-800">{{ submittedResult.booking.participants }} orang</span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              :href="submittedResult.whatsappUrl"
              target="_blank"
              rel="noopener"
              class="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-full shadow-md transition-all"
            >
              <MessageCircle class="w-5 h-5" />
              <span>Lanjut ke WhatsApp</span>
            </a>
            <button
              type="button"
              @click="resetAndClose"
              class="px-5 py-3 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>

        <!-- Booking Form -->
        <form v-else @submit.prevent="submitForm" class="p-6 space-y-4">
          <!-- Paket Trip Selector -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Pilih Paket Open Trip *
            </label>
            <select
              v-model="selectedTripId"
              required
              class="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-semibold text-[#0B3B68] focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
            >
              <option v-for="t in store.trips" :key="t.id" :value="t.id">
                {{ t.name }} — {{ formatRupiah(t.price) }}/pax ({{ t.duration }})
              </option>
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
                Rencana Tanggal
              </label>
              <input
                v-model="form.travelDate"
                type="date"
                class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
              />
            </div>
            <div>
              <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
                Jumlah Peserta
              </label>
              <input
                v-model.number="form.participants"
                type="number"
                min="1"
                max="50"
                class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Nama Lengkap *
            </label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Contoh: Anisa Putri"
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Nomor WhatsApp *
            </label>
            <input
              v-model="form.phone"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Email <span class="font-normal lowercase text-slate-400">(opsional)</span>
            </label>
            <input
              v-model="form.email"
              type="email"
              placeholder="nama@email.com"
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
              Catatan / Permintaan Khusus
            </label>
            <textarea
              v-model="form.notes"
              rows="2"
              placeholder="Contoh: Request titik kumpul atau alergi makanan..."
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30 focus:border-[#146EBE]"
            />
          </div>

          <p v-if="errorMsg" class="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
            {{ errorMsg }}
          </p>

          <!-- Estimated Total -->
          <div
            v-if="currentTrip"
            class="bg-sky-50 rounded-2xl px-4 py-3 flex items-center justify-between border border-sky-100"
          >
            <span class="text-xs font-semibold text-slate-600">
              Estimasi Total ({{ form.participants || 1 }} pax)
            </span>
            <span class="text-base font-extrabold text-[#146EBE] font-display">
              {{ formatRupiah(currentTrip.price * (form.participants || 1)) }}
            </span>
          </div>

          <button
            type="submit"
            :disabled="submitting"
            class="w-full inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-full shadow-md transition-all cursor-pointer"
          >
            <MessageCircle class="w-5 h-5" />
            <span>{{ submitting ? 'Memproses...' : 'Kirim & Konfirmasi via WhatsApp' }}</span>
          </button>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { X, MessageCircle, CheckCircle2 } from 'lucide-vue-next'
import {
  store,
  closeBookingModal,
  createBooking,
  formatRupiah,
  showToast,
} from '../services/tripnusaStore'

const selectedTripId = ref('')
const submitting = ref(false)
const errorMsg = ref('')
const submittedResult = ref(null)

const form = ref({
  name: '',
  phone: '',
  email: '',
  notes: '',
  travelDate: '',
  participants: 2,
})

const currentTrip = computed(
  () => store.trips.find((t) => t.id === selectedTripId.value) || store.trips[0] || null
)

watch(
  () => store.bookingModal.isOpen,
  (isOpen) => {
    if (isOpen) {
      submittedResult.value = null
      errorMsg.value = ''
      selectedTripId.value = store.bookingModal.trip?.id || store.trips[0]?.id || ''
      form.value.travelDate = store.bookingModal.travelDate || ''
      form.value.participants = store.bookingModal.participants || 2
    }
  }
)

async function submitForm() {
  errorMsg.value = ''
  if (!form.value.name.trim() || !form.value.phone.trim()) {
    errorMsg.value = 'Nama lengkap dan nomor WhatsApp wajib diisi.'
    return
  }
  if (form.value.phone.replace(/\D/g, '').length < 9) {
    errorMsg.value = 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).'
    return
  }

  submitting.value = true
  try {
    const tripObj = currentTrip.value
    const result = await createBooking({
      name: form.value.name,
      phone: form.value.phone,
      email: form.value.email,
      notes: form.value.notes,
      tripId: tripObj?.id || '',
      tripName: tripObj?.name || 'Paket TripNusa',
      travelDate: form.value.travelDate,
      participants: form.value.participants,
    })

    submittedResult.value = result
    showToast('Pemesanan dicatat! Lanjutkan konfirmasi ke WhatsApp.')

    // Attempt to open WhatsApp in new tab as specified by MVP flow
    window.open(result.whatsappUrl, '_blank', 'noopener')
  } finally {
    submitting.value = false
  }
}

function resetAndClose() {
  form.value.name = ''
  form.value.phone = ''
  form.value.email = ''
  form.value.notes = ''
  submittedResult.value = null
  closeBookingModal()
}
</script>
