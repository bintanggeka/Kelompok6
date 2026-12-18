<template>
  <div class="pt-28 pb-20 bg-slate-50 min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- LOGIN GATE -->
      <div v-if="!authenticated" class="max-w-md mx-auto bg-white rounded-3xl shadow-card border border-slate-100 p-8 mt-6">
        <div class="text-center mb-6">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-sky-100 text-[#146EBE] flex items-center justify-center mb-3">
            <Lock class="w-7 h-7" />
          </div>
          <h1 class="text-2xl font-black text-[#0B3B68] font-display">
            Login Administrator
          </h1>
          <p class="text-xs text-slate-500 mt-1">
            Masuk untuk mengelola paket wisata, galeri, testimoni, dan status pemesanan.
          </p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Email Admin</label>
            <input
              v-model="loginForm.email"
              type="email"
              required
              placeholder="admin@tripnusa.id"
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30"
            />
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Password</label>
            <input
              v-model="loginForm.password"
              type="password"
              required
              placeholder="••••••••"
              class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#146EBE]/30"
            />
          </div>

          <p v-if="loginError" class="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
            {{ loginError }}
          </p>

          <button
            type="submit"
            :disabled="loggingIn"
            class="w-full bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold py-3 rounded-full shadow-sm transition-colors cursor-pointer"
          >
            {{ loggingIn ? 'Memverifikasi...' : 'Masuk ke Dashboard' }}
          </button>
        </form>

        <div class="mt-6 p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-xs text-slate-600 space-y-1">
          <p class="font-bold text-[#0B3B68]">Info Mode Demo / Lokal:</p>
          <p>Email: <code class="font-mono font-bold">admin@tripnusa.id</code></p>
          <p>Password: <code class="font-mono font-bold">tripnusa123</code></p>
          <p class="text-[11px] text-slate-500 pt-1">
            Atau gunakan akun Superuser PocketBase Anda saat server PocketBase aktif.
          </p>
        </div>
      </div>

      <!-- ADMIN DASHBOARD -->
      <div v-else class="space-y-8">
        <!-- Top Bar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl p-6 shadow-card border border-slate-100">
          <div>
            <div class="flex items-center gap-2.5">
              <h1 class="text-2xl sm:text-3xl font-black text-[#0B3B68] font-display">
                Dashboard Admin TripNusa
              </h1>
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                :class="
                  store.pbConnected
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                "
              >
                {{ store.pbConnected ? 'PocketBase Terhubung' : 'Mode Demo Lokal' }}
              </span>
            </div>
            <p class="text-sm text-slate-500 mt-1">
              Kelola data paket open trip, galeri perjalanan, testimoni pelanggan, dan pemesanan masuk.
            </p>
          </div>

          <button
            type="button"
            @click="handleLogout"
            class="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-sm font-bold text-slate-700 transition-colors cursor-pointer"
          >
            <LogOut class="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>

        <!-- Summary Stats -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl p-5 shadow-card border border-slate-100">
            <span class="text-xs font-bold text-slate-400 uppercase">Total Paket</span>
            <p class="text-3xl font-black text-[#0B3B68] font-display mt-1">{{ store.trips.length }}</p>
          </div>
          <div class="bg-white rounded-2xl p-5 shadow-card border border-slate-100">
            <span class="text-xs font-bold text-slate-400 uppercase">Foto Galeri</span>
            <p class="text-3xl font-black text-[#0B3B68] font-display mt-1">{{ store.galleries.length }}</p>
          </div>
          <div class="bg-white rounded-2xl p-5 shadow-card border border-slate-100">
            <span class="text-xs font-bold text-slate-400 uppercase">Testimoni</span>
            <p class="text-3xl font-black text-[#0B3B68] font-display mt-1">{{ store.testimonials.length }}</p>
          </div>
          <div class="bg-white rounded-2xl p-5 shadow-card border border-slate-100">
            <span class="text-xs font-bold text-slate-400 uppercase">Total Booking</span>
            <p class="text-3xl font-black text-[#146EBE] font-display mt-1">{{ store.bookings.length }}</p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            @click="activeTab = tab.id"
            class="px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
            :class="
              activeTab === tab.id
                ? 'bg-[#146EBE] text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-[#146EBE]'
            "
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- TAB 1: BOOKINGS -->
        <section v-if="activeTab === 'bookings'" class="bg-white rounded-3xl p-6 shadow-card border border-slate-100">
          <h2 class="text-xl font-extrabold text-[#0B3B68] font-display mb-4">
            Data Pemesanan Masuk
          </h2>

          <div v-if="store.bookings.length === 0" class="py-10 text-center text-sm text-slate-500">
            Belum ada pemesanan masuk.
          </div>

          <div v-else class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th class="py-3 pr-4">Pelanggan</th>
                  <th class="py-3 pr-4">Paket &amp; Jadwal</th>
                  <th class="py-3 pr-4">Peserta</th>
                  <th class="py-3 pr-4">Catatan</th>
                  <th class="py-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="b in store.bookings" :key="b.id" class="hover:bg-slate-50/70">
                  <td class="py-3.5 pr-4">
                    <p class="font-bold text-[#0B3B68]">{{ b.name }}</p>
                    <p class="text-xs text-slate-500">{{ b.phone }}</p>
                    <p v-if="b.email" class="text-xs text-slate-400">{{ b.email }}</p>
                  </td>
                  <td class="py-3.5 pr-4">
                    <p class="font-semibold text-slate-800">{{ b.trip_name }}</p>
                    <p class="text-xs text-slate-500">{{ b.travel_date || 'Tanggal fleksibel' }}</p>
                  </td>
                  <td class="py-3.5 pr-4 font-semibold">{{ b.participants || 1 }} pax</td>
                  <td class="py-3.5 pr-4 text-xs text-slate-600 max-w-xs">{{ b.notes || '-' }}</td>
                  <td class="py-3.5 pr-4">
                    <select
                      :value="b.status"
                      @change="changeBookingStatus(b.id, $event.target.value)"
                      class="rounded-full px-3 py-1.5 text-xs font-bold border focus:outline-none cursor-pointer"
                      :class="statusBadgeClass(b.status)"
                    >
                      <option value="Baru">Baru</option>
                      <option value="Dikonfirmasi">Dikonfirmasi</option>
                      <option value="Selesai">Selesai</option>
                      <option value="Dibatalkan">Dibatalkan</option>
                    </select>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- TAB 2: TRIPS -->
        <section v-if="activeTab === 'trips'" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Add Trip Form -->
          <form
            @submit.prevent="submitNewTrip"
            class="lg:col-span-5 bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-4"
          >
            <h2 class="text-xl font-extrabold text-[#0B3B68] font-display">
              Tambah Paket Wisata
            </h2>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Nama Paket *</label>
              <input v-model="tripForm.name" required placeholder="Contoh: Dieng Plateau Trip" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Destinasi *</label>
                <input v-model="tripForm.destination" required placeholder="Jawa Tengah" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Durasi *</label>
                <input v-model="tripForm.duration" required placeholder="2D1N" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Harga (Rp) *</label>
                <input v-model.number="tripForm.price" type="number" min="0" required placeholder="450000" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Label / Tag</label>
                <input v-model="tripForm.tag" placeholder="Best Seller 🔥" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Titik Kumpul</label>
              <input v-model="tripForm.meeting_point" placeholder="Stasiun Purwokerto / Plaza Semanggi" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">URL Gambar / Upload Foto</label>
              <input v-model="tripForm.image_url" placeholder="/images/trip-bromo.jpg" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mb-2" />
              <input type="file" accept="image/*" @change="onTripFileChange" class="text-xs text-slate-500" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Deskripsi Paket</label>
              <textarea v-model="tripForm.description" rows="3" placeholder="Jelaskan fasilitas dan rute perjalanan..." class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold py-3 rounded-full cursor-pointer"
            >
              <Plus class="w-4 h-4" />
              <span>Tambah Paket</span>
            </button>
          </form>

          <!-- Trip List (MVP: Tambah & Hapus) -->
          <div class="lg:col-span-7 bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-extrabold text-[#0B3B68] font-display">
                Daftar Paket ({{ store.trips.length }})
              </h2>
              <span class="text-xs text-slate-400">Sesuai MVP: Tambah &amp; Hapus</span>
            </div>

            <div class="space-y-3">
              <div
                v-for="t in store.trips"
                :key="t.id"
                class="flex items-center justify-between gap-4 p-3 rounded-2xl border border-slate-100 hover:bg-slate-50"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <img
                    :src="resolveImageUrl(t)"
                    :alt="t.name"
                    class="w-16 h-12 rounded-xl object-cover shrink-0 bg-slate-100"
                  />
                  <div class="min-w-0">
                    <p class="font-bold text-[#0B3B68] truncate">{{ t.name }}</p>
                    <p class="text-xs text-slate-500">
                      {{ t.destination }} · {{ t.duration }} · <strong class="text-[#146EBE]">{{ formatRupiah(t.price) }}</strong>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  @click="removeTrip(t.id)"
                  class="p-2 rounded-xl text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  title="Hapus Paket"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- TAB 3: GALLERIES -->
        <section v-if="activeTab === 'galleries'" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            @submit.prevent="submitNewGallery"
            class="lg:col-span-4 bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-4"
          >
            <h2 class="text-xl font-extrabold text-[#0B3B68] font-display">
              Tambah Foto Galeri
            </h2>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Keterangan Foto *</label>
              <input v-model="galleryForm.caption" required placeholder="Sunrise di Puncak Bromo" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">URL Gambar / Upload Foto</label>
              <input v-model="galleryForm.image_url" placeholder="/images/gallery-group.jpg" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mb-2" />
              <input type="file" accept="image/*" @change="onGalleryFileChange" class="text-xs text-slate-500" />
            </div>

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold py-3 rounded-full cursor-pointer"
            >
              <Plus class="w-4 h-4" />
              <span>Tambah ke Galeri</span>
            </button>
          </form>

          <div class="lg:col-span-8 bg-white rounded-3xl p-6 shadow-card border border-slate-100">
            <h2 class="text-xl font-extrabold text-[#0B3B68] font-display mb-4">
              Daftar Foto Galeri ({{ store.galleries.length }})
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                v-for="g in store.galleries"
                :key="g.id"
                class="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 flex flex-col"
              >
                <img :src="resolveImageUrl(g)" :alt="g.caption" class="w-full h-36 object-cover" />
                <div class="p-3 flex items-center justify-between gap-2">
                  <p class="text-xs font-semibold text-slate-700 line-clamp-2">{{ g.caption }}</p>
                  <button
                    type="button"
                    @click="removeGallery(g.id)"
                    class="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 shrink-0 cursor-pointer"
                    title="Hapus Foto"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- TAB 4: TESTIMONIALS -->
        <section v-if="activeTab === 'testimonials'" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            @submit.prevent="submitNewTestimonial"
            class="lg:col-span-4 bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-4"
          >
            <h2 class="text-xl font-extrabold text-[#0B3B68] font-display">
              Tambah Testimoni
            </h2>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Nama Pelanggan *</label>
              <input v-model="testiForm.name" required placeholder="Contoh: Raka Mahendra" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Nama Paket Trip *</label>
              <input v-model="testiForm.trip" required placeholder="Bromo Sunrise Trip" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Isi Testimoni *</label>
              <textarea v-model="testiForm.quote" required rows="3" placeholder="Ceritakan pengalaman pelanggan..." class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 bg-[#146EBE] hover:bg-[#0F599D] text-white font-bold py-3 rounded-full cursor-pointer"
            >
              <Plus class="w-4 h-4" />
              <span>Tambah Testimoni</span>
            </button>
          </form>

          <div class="lg:col-span-8 bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-3">
            <h2 class="text-xl font-extrabold text-[#0B3B68] font-display mb-2">
              Daftar Testimoni ({{ store.testimonials.length }})
            </h2>

            <div
              v-for="t in store.testimonials"
              :key="t.id"
              class="p-4 rounded-2xl border border-slate-100 flex items-start justify-between gap-4 hover:bg-slate-50"
            >
              <div>
                <p class="text-sm text-slate-700 font-medium">"{{ t.quote }}"</p>
                <p class="text-xs font-bold text-[#0B3B68] mt-1.5">
                  {{ t.name }} · <span class="text-[#146EBE]">{{ t.trip }}</span>
                </p>
              </div>
              <button
                type="button"
                @click="removeTestimonial(t.id)"
                class="p-2 rounded-xl text-rose-500 hover:bg-rose-50 shrink-0 cursor-pointer"
                title="Hapus Testimoni"
              >
                <Trash2 class="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Lock, LogOut, Plus, Trash2 } from 'lucide-vue-next'
import {
  store,
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
  addTrip,
  deleteTrip,
  addGallery,
  deleteGallery,
  addTestimonial,
  deleteTestimonial,
  updateBookingStatus,
  formatRupiah,
  resolveImageUrl,
  showToast,
} from '../services/tripnusaStore'

const authenticated = computed(() => isAdminAuthenticated())
const activeTab = ref('bookings')

const tabs = [
  { id: 'bookings', label: 'Data Booking' },
  { id: 'trips', label: 'Paket Wisata' },
  { id: 'galleries', label: 'Galeri Foto' },
  { id: 'testimonials', label: 'Testimoni' },
]

const loginForm = ref({ email: '', password: '' })
const loginError = ref('')
const loggingIn = ref(false)

const tripForm = ref({
  name: '',
  destination: '',
  duration: '',
  price: 500000,
  tag: '',
  meeting_point: '',
  image_url: '/images/trip-bromo.jpg',
  description: '',
  imageFile: null,
  imagePreview: '',
})

const galleryForm = ref({
  caption: '',
  image_url: '/images/gallery-group.jpg',
  imageFile: null,
  imagePreview: '',
})

const testiForm = ref({
  name: '',
  trip: '',
  quote: '',
})

async function handleLogin() {
  loginError.value = ''
  loggingIn.value = true
  try {
    const res = await loginAdmin(loginForm.value.email, loginForm.value.password)
    if (!res.ok) {
      loginError.value = res.error
    } else {
      showToast(
        res.mode === 'pocketbase'
          ? 'Berhasil masuk ke Dashboard Admin (PocketBase).'
          : 'Berhasil masuk ke Dashboard Admin (Mode Demo Lokal).'
      )
    }
  } finally {
    loggingIn.value = false
  }
}

function handleLogout() {
  logoutAdmin()
  showToast('Anda telah keluar dari Dashboard Admin.')
}

function onTripFileChange(e) {
  const file = e.target.files?.[0]
  if (!file) return
  tripForm.value.imageFile = file
  const reader = new FileReader()
  reader.onload = () => {
    tripForm.value.imagePreview = reader.result
  }
  reader.readAsDataURL(file)
}

function onGalleryFileChange(e) {
  const file = e.target.files?.[0]
  if (!file) return
  galleryForm.value.imageFile = file
  const reader = new FileReader()
  reader.onload = () => {
    galleryForm.value.imagePreview = reader.result
  }
  reader.readAsDataURL(file)
}

async function submitNewTrip() {
  await addTrip(tripForm.value)
  showToast('Paket wisata berhasil ditambahkan!')
  tripForm.value = {
    name: '',
    destination: '',
    duration: '',
    price: 500000,
    tag: '',
    meeting_point: '',
    image_url: '/images/trip-bromo.jpg',
    description: '',
    imageFile: null,
    imagePreview: '',
  }
}

async function removeTrip(id) {
  await deleteTrip(id)
  showToast('Paket wisata berhasil dihapus.')
}

async function submitNewGallery() {
  await addGallery(galleryForm.value)
  showToast('Foto galeri berhasil ditambahkan!')
  galleryForm.value = {
    caption: '',
    image_url: '/images/gallery-group.jpg',
    imageFile: null,
    imagePreview: '',
  }
}

async function removeGallery(id) {
  await deleteGallery(id)
  showToast('Foto galeri berhasil dihapus.')
}

async function submitNewTestimonial() {
  await addTestimonial(testiForm.value)
  showToast('Testimoni berhasil ditambahkan!')
  testiForm.value = { name: '', trip: '', quote: '' }
}

async function removeTestimonial(id) {
  await deleteTestimonial(id)
  showToast('Testimoni berhasil dihapus.')
}

async function changeBookingStatus(id, status) {
  await updateBookingStatus(id, status)
  showToast(`Status pemesanan diubah menjadi "${status}".`)
}

function statusBadgeClass(status) {
  switch (status) {
    case 'Dikonfirmasi':
      return 'bg-sky-100 text-[#146EBE] border-sky-200'
    case 'Selesai':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    case 'Dibatalkan':
      return 'bg-rose-100 text-rose-700 border-rose-200'
    default:
      return 'bg-amber-100 text-amber-800 border-amber-200'
  }
}
</script>
