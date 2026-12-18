export const SEED_TRIPS = [
  {
    id: 'trip-bromo',
    name: 'Bromo Sunrise Trip',
    destination: 'Jawa Timur',
    duration: '2D1N',
    price: 395000,
    tag: 'Best Seller 🔥',
    meeting_point: 'Stasiun Malang / Surabaya (Pukul 23.00 WIB)',
    image_url: '/images/trip-bromo.jpg',
    description:
      'Nikmati keajaiban matahari terbit dari Penanjakan Bromo, menyusuri Lautan Pasir dengan Jeep 4x4, mendaki Kawah Bromo, hingga berfoto di Savana Bukit Teletubbies dan Pasir Berbisik. Sudah termasuk transportasi PP, Jeep Bromo, tiket masuk wisatawan lokal, dokumentasi, dan tour leader berpengalaman.',
  },
  {
    id: 'trip-raja-ampat',
    name: 'Explore Raja Ampat',
    destination: 'Papua Barat',
    duration: '3D2N',
    price: 1750000,
    tag: 'Favorit',
    meeting_point: 'Bandara Domine Eduard Osok, Sorong / Pelabuhan Sorong',
    image_url: '/images/trip-raja-ampat.jpg',
    description:
      'Jelajahi surga bahari Timur Indonesia! Mengunjungi Piaynemo, Telaga Bintang, Desa Wisata Arborek, Pasir Timbul, dan spot snorkeling terbaik Raja Ampat. Termasuk speedboat antar pulau, homestay tepi pantai, makan selama trip, alat snorkeling, dan guide lokal ramah.',
  },
  {
    id: 'trip-toba',
    name: 'Danau Toba Adventure',
    destination: 'Sumatera Utara',
    duration: '3D2N',
    price: 1250000,
    tag: 'Populer',
    meeting_point: 'Bandara Kualanamu / Kota Medan',
    image_url: '/images/trip-toba.jpg',
    description:
      'Petualangan seru mengelilingi danau vulkanik terbesar di dunia! Mengunjungi Bukit Holbung, Air Terjun Efrata, Pulau Samosir, Desa Tomok, dan Menara Pandang Tele. Termasuk transportasi AC, kapal penyeberangan, penginapan nyaman, makan sesuai itinerary, dan dokumentasi.',
  },
  {
    id: 'trip-curug',
    name: 'Curug Cimahi Trip',
    destination: 'Jawa Barat',
    duration: '1D',
    price: 275000,
    tag: 'Hemat',
    meeting_point: 'Plaza Semanggi Jakarta / Stasiun Bandung',
    image_url: '/images/trip-curug.jpg',
    description:
      'One day escape menyegarkan pikiran di Air Terjun Pelangi (Curug Cimahi) Bandung Barat, dilanjutkan wisata kuliner Lembang dan spot foto alam pinus. Cocok untuk healing singkat di akhir pekan tanpa perlu cuti kerja.',
  },
  {
    id: 'trip-labuan-bajo',
    name: 'Sailing Komodo Labuan Bajo',
    destination: 'Nusa Tenggara Timur',
    duration: '3D2N',
    price: 2450000,
    tag: 'Best Seller 🔥',
    meeting_point: 'Bandara Komodo / Pelabuhan Labuan Bajo',
    image_url: '/images/gallery-beach.jpg',
    description:
      'Berlayar menggunakan kapal phinisi menyusuri Pulau Padar, Pink Beach, Pulau Komodo, Taka Makassar, dan Manta Point. Pengalaman menginap di atas kapal dengan sunset spektakuler dan hidangan laut segar.',
  },
  {
    id: 'trip-prau',
    name: 'Gunung Prau Golden Sunrise',
    destination: 'Jawa Tengah',
    duration: '2D1N',
    price: 490000,
    tag: 'Pendaki Pemula',
    meeting_point: 'Terminal Kampung Rambutan / Basecamp Patak Banteng Dieng',
    image_url: '/images/gallery-hike.jpg',
    description:
      'Pendakian ramah pemula ke puncak Gunung Prau 2.565 mdpl untuk menyaksikan deretan gunung Sindoro, Sumbing, Merapi, dan Merbabu di atas hamparan awan keemasan. Termasuk tenda, sleeping bag, porter tim, makan di gunung, dan pemandu.',
  },
]

export const SEED_GALLERIES = [
  {
    id: 'gal-1',
    image_url: '/images/gallery-group.jpg',
    caption: 'Kebersamaan peserta Open Trip Dataran Tinggi bersama TripNusa',
  },
  {
    id: 'gal-2',
    image_url: '/images/about-trip.jpg',
    caption: 'Menyambut matahari terbit di puncak bersama sahabat baru',
  },
  {
    id: 'gal-3',
    image_url: '/images/gallery-beach.jpg',
    caption: 'Air laut sebening kristal di teluk tersembunyi Indonesia Timur',
  },
  {
    id: 'gal-4',
    image_url: '/images/gallery-hike.jpg',
    caption: 'Menyusuri jalur trekking hijau dengan pemandangan pegunungan',
  },
  {
    id: 'gal-5',
    image_url: '/images/gallery-sunset.jpg',
    caption: 'Momen golden sunset tak terlupakan di akhir perjalanan',
  },
  {
    id: 'gal-6',
    image_url: '/images/trip-bromo.jpg',
    caption: 'Keindahan kawah Gunung Bromo di pagi hari yang cerah',
  },
]

export const SEED_TESTIMONIALS = [
  {
    id: 'testi-1',
    name: 'Anisa Putri',
    role: 'Peserta Trip',
    trip: 'Bromo Sunrise Trip',
    avatar: '/images/avatar-anisa.jpg',
    quote:
      'Open trip bareng TripNusa bener-bener seru! Guide-nya ramah, perjalanan terorganisir, dan pemandangannya luar biasa. Pasti bakal ikut lagi!',
  },
  {
    id: 'testi-2',
    name: 'Rizky Pratama',
    role: 'Peserta Trip',
    trip: 'Explore Raja Ampat',
    avatar: '',
    quote:
      'Awalnya ragu ikut open trip sendirian, tapi tim TripNusa bikin suasana cepat akrab. Spot snorkeling di Raja Ampat juara banget dan harganya tetap bersahabat.',
  },
  {
    id: 'testi-3',
    name: 'Nadia Kusuma',
    role: 'Peserta Trip',
    trip: 'Danau Toba Adventure',
    avatar: '',
    quote:
      'Itinerary tertata rapi dari penjemputan sampai pulang. Penginapan nyaman, makanannya enak, dan foto dokumentasi dari guide hasilnya estetik semua!',
  },
  {
    id: 'testi-4',
    name: 'Dimas Arya',
    role: 'Peserta Trip',
    trip: 'Curug Cimahi Trip',
    avatar: '',
    quote:
      'Cocok banget buat weekend getaway. Proses booking lewat website dan konfirmasi WhatsApp-nya cepat dan informatif. Recommended!',
  },
]

export const SEED_BOOKINGS = [
  {
    id: 'book-demo-1',
    name: 'Budi Santoso',
    phone: '081298765432',
    email: 'budi.santoso@example.com',
    notes: 'Mohon kursi Jeep berdekatan untuk 2 orang.',
    trip: 'trip-bromo',
    trip_name: 'Bromo Sunrise Trip',
    travel_date: '2026-12-26',
    participants: 2,
    status: 'Dikonfirmasi',
    created: '2026-12-16T08:30:00Z',
  },
  {
    id: 'book-demo-2',
    name: 'Siti Rahmawati',
    phone: '085611223344',
    email: 'siti.rahma@example.com',
    notes: 'Alergi udang untuk menu makan siang.',
    trip: 'trip-raja-ampat',
    trip_name: 'Explore Raja Ampat',
    travel_date: '2027-01-10',
    participants: 3,
    status: 'Baru',
    created: '2026-12-17T06:15:00Z',
  },
]
