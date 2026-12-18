import { reactive } from 'vue'
import PocketBase from 'pocketbase'
import {
  SEED_TRIPS,
  SEED_GALLERIES,
  SEED_TESTIMONIALS,
  SEED_BOOKINGS,
} from '../data/seedData'

const rawPbUrl =
  import.meta.env.VITE_POCKETBASE_URL ||
  (import.meta.env.PROD ? '/' : 'http://127.0.0.1:8090')
const PB_URL =
  rawPbUrl === '/' && typeof window !== 'undefined' ? window.location.origin : rawPbUrl
export const WHATSAPP_ADMIN = import.meta.env.VITE_WHATSAPP_ADMIN || '6281234567890'

export const pb = new PocketBase(PB_URL)
pb.autoCancellation(false)

const STORAGE_KEYS = {
  trips: 'tripnusa_trips_v1',
  galleries: 'tripnusa_galleries_v1',
  testimonials: 'tripnusa_testimonials_v1',
  bookings: 'tripnusa_bookings_v1',
  demoAdmin: 'tripnusa_demo_admin_v1',
}

function loadLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // ignore storage errors
  }
  return structuredClone(fallback)
}

function saveLocal(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // ignore storage errors
  }
}

export function resolveImageUrl(record, field = 'image') {
  if (!record) return '/images/trip-bromo.jpg'
  if (record[field] && record.collectionId && pb.baseURL) {
    return pb.files.getURL(record, record[field])
  }
  return record.image_url || record[field] || '/images/trip-bromo.jpg'
}

export function formatRupiah(amount) {
  const num = Number(amount) || 0
  return 'Rp ' + num.toLocaleString('id-ID')
}

export function buildWhatsAppBookingUrl(booking) {
  const lines = [
    'Halo Admin TripNusa! Saya ingin melakukan pemesanan Open Trip:',
    '',
    `*Paket Trip:* ${booking.trip_name}`,
    `*Nama Lengkap:* ${booking.name}`,
    `*No. WhatsApp:* ${booking.phone}`,
    booking.email ? `*Email:* ${booking.email}` : null,
    booking.travel_date ? `*Rencana Tanggal:* ${booking.travel_date}` : null,
    booking.participants ? `*Jumlah Peserta:* ${booking.participants} orang` : null,
    booking.notes ? `*Catatan:* ${booking.notes}` : null,
    '',
    'Mohon info konfirmasi dan ketersediaan kuotanya. Terima kasih!',
  ].filter(Boolean)

  return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(lines.join('\n'))}`
}

export const store = reactive({
  trips: loadLocal(STORAGE_KEYS.trips, SEED_TRIPS),
  galleries: loadLocal(STORAGE_KEYS.galleries, SEED_GALLERIES),
  testimonials: loadLocal(STORAGE_KEYS.testimonials, SEED_TESTIMONIALS),
  bookings: loadLocal(STORAGE_KEYS.bookings, SEED_BOOKINGS),

  pbConnected: false,
  loading: false,
  isDemoAdmin: localStorage.getItem(STORAGE_KEYS.demoAdmin) === 'true',

  bookingModal: {
    isOpen: false,
    trip: null,
    travelDate: '',
    participants: 2,
  },

  lightbox: {
    isOpen: false,
    item: null,
  },

  toast: {
    show: false,
    message: '',
    type: 'success',
  },
})

let toastTimer = null
export function showToast(message, type = 'success') {
  store.toast.message = message
  store.toast.type = type
  store.toast.show = true
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    store.toast.show = false
  }, 3500)
}

export function openBookingModal(trip = null, options = {}) {
  store.bookingModal.trip = trip || store.trips[0] || null
  store.bookingModal.travelDate = options.travelDate || ''
  store.bookingModal.participants = options.participants || 2
  store.bookingModal.isOpen = true
}

export function closeBookingModal() {
  store.bookingModal.isOpen = false
}

export function openLightbox(item) {
  store.lightbox.item = item
  store.lightbox.isOpen = true
}

export function closeLightbox() {
  store.lightbox.isOpen = false
  store.lightbox.item = null
}

export function isAdminAuthenticated() {
  return pb.authStore.isValid || store.isDemoAdmin
}

export async function initStoreData() {
  store.loading = true
  try {
    await pb.health.check()
    store.pbConnected = true

    const [tripsRes, galleriesRes, testimonialsRes] = await Promise.all([
      pb.collection('trips').getFullList({ sort: '-created' }).catch(() => null),
      pb.collection('galleries').getFullList({ sort: '-created' }).catch(() => null),
      pb.collection('testimonials').getFullList({ sort: '-created' }).catch(() => null),
    ])

    if (tripsRes && tripsRes.length > 0) {
      store.trips = tripsRes.map((r) => ({
        ...r,
        image_url: resolveImageUrl(r),
      }))
    }
    if (galleriesRes && galleriesRes.length > 0) {
      store.galleries = galleriesRes.map((r) => ({
        ...r,
        image_url: resolveImageUrl(r),
      }))
    }
    if (testimonialsRes && testimonialsRes.length > 0) {
      store.testimonials = testimonialsRes
    }

    if (pb.authStore.isValid) {
      await fetchAdminBookings()
    }
  } catch {
    store.pbConnected = false
  } finally {
    store.loading = false
  }
}

export async function fetchAdminBookings() {
  if (!store.pbConnected || !pb.authStore.isValid) return
  try {
    const res = await pb.collection('bookings').getFullList({ sort: '-created' })
    store.bookings = res
  } catch {
    // keep local bookings if permission/network issue
  }
}

export async function loginAdmin(email, password) {
  // 1. Try PocketBase superuser/admin login if connected
  try {
    await pb.health.check()
    store.pbConnected = true
    try {
      await pb.collection('_superusers').authWithPassword(email, password)
      store.isDemoAdmin = false
      await fetchAdminBookings()
      return { ok: true, mode: 'pocketbase' }
    } catch {
      // Fallback for PocketBase v0.22 and older admins endpoint or users collection
      try {
        await pb.admins.authWithPassword(email, password)
        store.isDemoAdmin = false
        await fetchAdminBookings()
        return { ok: true, mode: 'pocketbase' }
      } catch (err) {
        // Check demo fallback below if matches demo credential
        if (email !== 'admin@tripnusa.id' || password !== 'tripnusa123') {
          return { ok: false, error: err?.message || 'Email atau password administrator salah.' }
        }
      }
    }
  } catch {
    store.pbConnected = false
  }

  // 2. Demo / Offline mode credential check
  if (email === 'admin@tripnusa.id' && password === 'tripnusa123') {
    store.isDemoAdmin = true
    localStorage.setItem(STORAGE_KEYS.demoAdmin, 'true')
    return { ok: true, mode: 'demo' }
  }

  return {
    ok: false,
    error: 'Kredensial tidak cocok. Untuk mode demo gunakan admin@tripnusa.id / tripnusa123.',
  }
}

export function logoutAdmin() {
  pb.authStore.clear()
  store.isDemoAdmin = false
  localStorage.removeItem(STORAGE_KEYS.demoAdmin)
}

export async function createBooking(payload) {
  const newRecord = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: (payload.email || '').trim(),
    notes: (payload.notes || '').trim(),
    trip: payload.tripId || '',
    trip_name: payload.tripName,
    travel_date: payload.travelDate || '',
    participants: Number(payload.participants) || 1,
    status: 'Baru',
  }

  let savedToPb = false
  try {
    const created = await pb.collection('bookings').create(newRecord)
    store.bookings.unshift(created)
    store.pbConnected = true
    savedToPb = true
  } catch {
    // Graceful fallback to local store when PocketBase is unavailable
    const localRecord = {
      ...newRecord,
      id: 'book-' + Date.now(),
      created: new Date().toISOString(),
    }
    store.bookings.unshift(localRecord)
    saveLocal(STORAGE_KEYS.bookings, store.bookings)
  }

  return {
    savedToPb,
    booking: newRecord,
    whatsappUrl: buildWhatsAppBookingUrl(newRecord),
  }
}

export async function addTrip(form) {
  const tripPayload = {
    name: form.name.trim(),
    destination: form.destination.trim(),
    duration: form.duration.trim(),
    price: Number(form.price) || 0,
    description: form.description.trim(),
    meeting_point: form.meeting_point.trim(),
    tag: form.tag.trim(),
    image_url: form.image_url?.trim() || '/images/trip-bromo.jpg',
  }

  if (store.pbConnected && pb.authStore.isValid) {
    try {
      const fd = new FormData()
      Object.entries(tripPayload).forEach(([k, v]) => fd.append(k, v))
      if (form.imageFile) {
        fd.append('image', form.imageFile)
      }
      const created = await pb.collection('trips').create(fd)
      const normalized = { ...created, image_url: resolveImageUrl(created) }
      store.trips.unshift(normalized)
      return normalized
    } catch {
      // fallback below
    }
  }

  const localTrip = {
    ...tripPayload,
    id: 'trip-' + Date.now(),
    image_url: form.imagePreview || tripPayload.image_url,
  }
  store.trips.unshift(localTrip)
  saveLocal(STORAGE_KEYS.trips, store.trips)
  return localTrip
}

export async function deleteTrip(id) {
  if (store.pbConnected && pb.authStore.isValid) {
    try {
      await pb.collection('trips').delete(id)
    } catch {
      // ignore if local id
    }
  }
  store.trips = store.trips.filter((t) => t.id !== id)
  saveLocal(STORAGE_KEYS.trips, store.trips)
}

export async function addGallery(form) {
  const payload = {
    caption: form.caption.trim(),
    image_url: form.image_url?.trim() || '/images/gallery-group.jpg',
  }

  if (store.pbConnected && pb.authStore.isValid) {
    try {
      const fd = new FormData()
      fd.append('caption', payload.caption)
      fd.append('image_url', payload.image_url)
      if (form.imageFile) {
        fd.append('image', form.imageFile)
      }
      const created = await pb.collection('galleries').create(fd)
      const normalized = { ...created, image_url: resolveImageUrl(created) }
      store.galleries.unshift(normalized)
      return normalized
    } catch {
      // fallback
    }
  }

  const localGal = {
    ...payload,
    id: 'gal-' + Date.now(),
    image_url: form.imagePreview || payload.image_url,
  }
  store.galleries.unshift(localGal)
  saveLocal(STORAGE_KEYS.galleries, store.galleries)
  return localGal
}

export async function deleteGallery(id) {
  if (store.pbConnected && pb.authStore.isValid) {
    try {
      await pb.collection('galleries').delete(id)
    } catch {
      // ignore
    }
  }
  store.galleries = store.galleries.filter((g) => g.id !== id)
  saveLocal(STORAGE_KEYS.galleries, store.galleries)
}

export async function addTestimonial(form) {
  const payload = {
    name: form.name.trim(),
    quote: form.quote.trim(),
    trip: form.trip.trim(),
    role: 'Peserta Trip',
  }

  if (store.pbConnected && pb.authStore.isValid) {
    try {
      const created = await pb.collection('testimonials').create(payload)
      store.testimonials.unshift(created)
      return created
    } catch {
      // fallback
    }
  }

  const localTesti = {
    ...payload,
    id: 'testi-' + Date.now(),
  }
  store.testimonials.unshift(localTesti)
  saveLocal(STORAGE_KEYS.testimonials, store.testimonials)
  return localTesti
}

export async function deleteTestimonial(id) {
  if (store.pbConnected && pb.authStore.isValid) {
    try {
      await pb.collection('testimonials').delete(id)
    } catch {
      // ignore
    }
  }
  store.testimonials = store.testimonials.filter((t) => t.id !== id)
  saveLocal(STORAGE_KEYS.testimonials, store.testimonials)
}

export async function updateBookingStatus(id, status) {
  if (store.pbConnected && pb.authStore.isValid) {
    try {
      await pb.collection('bookings').update(id, { status })
    } catch {
      // ignore
    }
  }
  const target = store.bookings.find((b) => b.id === id)
  if (target) {
    target.status = status
    saveLocal(STORAGE_KEYS.bookings, store.bookings)
  }
}
