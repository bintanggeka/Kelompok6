#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# TripNusa PocketBase Auto-Setup Script (Superuser + Schema Import + Seed Data)
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/bintanggeka/Kelompok6/main/setup-pocketbase.sh | bash
#   or custom admin credentials:
#   curl -fsSL https://raw.githubusercontent.com/bintanggeka/Kelompok6/main/setup-pocketbase.sh | bash -s -- admin@kenangantrip.my.id PasswordKuat123!
# ==============================================================================

ADMIN_EMAIL="${1:-admin@tripnusa.id}"
ADMIN_PASS="${2:-tripnusa123}"
PB_BIN="/opt/pocketbase/pocketbase"
PB_DATA="/opt/pocketbase/pb_data"
PB_API="http://127.0.0.1:8090"
APP_DIR="/opt/tripnusa"

echo "=========================================="
echo "  TripNusa PocketBase Auto-Setup          "
echo "=========================================="

if [ ! -x "${PB_BIN}" ]; then
  echo "[ERROR] PocketBase belum terpasang di ${PB_BIN}. Jalankan deploy-vps.sh terlebih dahulu."
  exit 1
fi

echo "[1/4] Memperbarui file skema dari GitHub..."
if [ -d "${APP_DIR}/.git" ]; then
  git -C "${APP_DIR}" fetch origin
  git -C "${APP_DIR}" reset --hard origin/main
fi

echo "[2/4] Membuat / memperbarui akun Superuser (${ADMIN_EMAIL})..."
"${PB_BIN}" superuser upsert "${ADMIN_EMAIL}" "${ADMIN_PASS}" --dir="${PB_DATA}"

systemctl restart pocketbase
sleep 2

echo "[3/4] Login API & mengimport koleksi database (pb_schema.json)..."
python3 - <<PYEOF
import json, urllib.request, urllib.error

pb_api = "${PB_API}"
email = "${ADMIN_EMAIL}"
password = "${ADMIN_PASS}"
schema_path = "${APP_DIR}/pocketbase/pb_schema.json"

def api_req(method, path, body=None, token=None):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = token
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(pb_api + path, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=15) as resp:
        raw = resp.read().decode("utf-8")
        return json.loads(raw) if raw else {}

auth = api_req("POST", "/api/collections/_superusers/auth-with-password", {
    "identity": email,
    "password": password,
})
token = auth["token"]
print(" - Autentikasi Superuser berhasil.")

with open(schema_path, "r", encoding="utf-8") as f:
    collections = json.load(f)

api_req("PUT", "/api/collections/import", {
    "collections": collections,
    "deleteMissing": False,
}, token=token)
print(" - Import 4 koleksi (trips, galleries, testimonials, bookings) berhasil.")

# Seed initial data only if trips collection is still empty
existing_trips = api_req("GET", "/api/collections/trips/records?perPage=1", token=token)
if existing_trips.get("totalItems", 0) == 0:
    seed_trips = [
        {
            "name": "Bromo Sunrise Trip",
            "destination": "Jawa Timur",
            "duration": "2D1N",
            "price": 395000,
            "tag": "Best Seller 🔥",
            "meeting_point": "Stasiun Malang / Surabaya (Pukul 23.00 WIB)",
            "image_url": "/images/trip-bromo.jpg",
            "description": "Nikmati keajaiban matahari terbit dari Penanjakan Bromo, menyusuri Lautan Pasir dengan Jeep 4x4, mendaki Kawah Bromo, hingga berfoto di Savana Bukit Teletubbies dan Pasir Berbisik."
        },
        {
            "name": "Explore Raja Ampat",
            "destination": "Papua Barat",
            "duration": "3D2N",
            "price": 1750000,
            "tag": "Favorit",
            "meeting_point": "Bandara Domine Eduard Osok, Sorong / Pelabuhan Sorong",
            "image_url": "/images/trip-raja-ampat.jpg",
            "description": "Jelajahi surga bahari Timur Indonesia! Mengunjungi Piaynemo, Telaga Bintang, Desa Wisata Arborek, Pasir Timbul, dan spot snorkeling terbaik Raja Ampat."
        },
        {
            "name": "Danau Toba Adventure",
            "destination": "Sumatera Utara",
            "duration": "3D2N",
            "price": 1250000,
            "tag": "Populer",
            "meeting_point": "Bandara Kualanamu / Kota Medan",
            "image_url": "/images/trip-toba.jpg",
            "description": "Petualangan seru mengelilingi danau vulkanik terbesar di dunia! Mengunjungi Bukit Holbung, Air Terjun Efrata, Pulau Samosir, Desa Tomok, dan Menara Pandang Tele."
        },
        {
            "name": "Curug Cimahi Trip",
            "destination": "Jawa Barat",
            "duration": "1D",
            "price": 275000,
            "tag": "Hemat",
            "meeting_point": "Plaza Semanggi Jakarta / Stasiun Bandung",
            "image_url": "/images/trip-curug.jpg",
            "description": "One day escape menyegarkan pikiran di Air Terjun Pelangi (Curug Cimahi) Bandung Barat, dilanjutkan wisata kuliner Lembang dan spot foto alam pinus."
        }
    ]
    for t in seed_trips:
        api_req("POST", "/api/collections/trips/records", t, token=token)
    print(" - Seed 4 paket open trip awal berhasil.")

existing_gal = api_req("GET", "/api/collections/galleries/records?perPage=1", token=token)
if existing_gal.get("totalItems", 0) == 0:
    seed_gal = [
        {"image_url": "/images/gallery-group.jpg", "caption": "Kebersamaan peserta Open Trip Dataran Tinggi bersama TripNusa"},
        {"image_url": "/images/about-trip.jpg", "caption": "Menyambut matahari terbit di puncak bersama sahabat baru"},
        {"image_url": "/images/gallery-beach.jpg", "caption": "Air laut sebening kristal di teluk tersembunyi Indonesia Timur"},
        {"image_url": "/images/gallery-hike.jpg", "caption": "Menyusuri jalur trekking hijau dengan pemandangan pegunungan"},
        {"image_url": "/images/gallery-sunset.jpg", "caption": "Momen golden sunset tak terlupakan di akhir perjalanan"},
    ]
    for g in seed_gal:
        api_req("POST", "/api/collections/galleries/records", g, token=token)
    print(" - Seed 5 foto galeri awal berhasil.")

existing_testi = api_req("GET", "/api/collections/testimonials/records?perPage=1", token=token)
if existing_testi.get("totalItems", 0) == 0:
    seed_testi = [
        {
            "name": "Anisa Putri",
            "role": "Peserta Trip",
            "trip": "Bromo Sunrise Trip",
            "avatar": "/images/avatar-anisa.jpg",
            "quote": "Open trip bareng TripNusa bener-bener seru! Guide-nya ramah, perjalanan terorganisir, dan pemandangannya luar biasa. Pasti bakal ikut lagi!"
        },
        {
            "name": "Rizky Pratama",
            "role": "Peserta Trip",
            "trip": "Explore Raja Ampat",
            "avatar": "",
            "quote": "Awalnya ragu ikut open trip sendirian, tapi tim TripNusa bikin suasana cepat akrab. Spot snorkeling di Raja Ampat juara banget dan harganya tetap bersahabat."
        },
        {
            "name": "Nadia Kusuma",
            "role": "Peserta Trip",
            "trip": "Danau Toba Adventure",
            "avatar": "",
            "quote": "Itinerary tertata rapi dari penjemputan sampai pulang. Penginapan nyaman, makanannya enak, dan foto dokumentasi dari guide hasilnya estetik semua!"
        }
    ]
    for item in seed_testi:
        api_req("POST", "/api/collections/testimonials/records", item, token=token)
    print(" - Seed 3 testimoni awal berhasil.")
PYEOF

echo "[4/4] Verifikasi endpoint publik..."
curl -fsSL "${PB_API}/api/collections/trips/records" >/dev/null && echo " - Endpoint /api/collections/trips/records : OK (200)"

echo ""
echo "=========================================="
echo "  POCKETBASE SIAP DIGUNAKAN!              "
echo "=========================================="
echo "Login Dashboard Admin Website (/admin) & PocketBase (/_/) :"
echo "  Email    : ${ADMIN_EMAIL}"
echo "  Password : ${ADMIN_PASS}"
echo "=========================================="
