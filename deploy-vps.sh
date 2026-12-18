#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# TripNusa Automated VPS Deployment Script (Ubuntu 24.04 LTS)
# Stack: Vue.js (Vite) + PocketBase + Caddy
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/bintanggeka/Kelompok6/main/deploy-vps.sh | bash
#   or with custom domain:
#   curl -fsSL https://raw.githubusercontent.com/bintanggeka/Kelompok6/main/deploy-vps.sh | bash -s -- tripnusa.id
# ==============================================================================

DOMAIN="${1:-:80}"
REPO_URL="https://github.com/bintanggeka/Kelompok6.git"
APP_DIR="/opt/tripnusa"
WEB_ROOT="/var/www/tripnusa/dist"
PB_DIR="/opt/pocketbase"
PB_FALLBACK_VER="0.25.9"

echo "=========================================="
echo "  TripNusa Auto-Deploy (Ubuntu 24.04 LTS) "
echo "  Target Site: ${DOMAIN}                  "
echo "=========================================="

if [ "$(id -u)" -ne 0 ]; then
  echo "[ERROR] Jalankan script ini sebagai root."
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

echo "[1/6] Memperbarui paket & menginstal dependensi dasar..."
apt-get update -y
apt-get install -y curl git unzip ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https

echo "[2/6] Memeriksa & menginstal Node.js 22 LTS..."
if ! command -v node >/dev/null 2>&1 || [ "$(node -v | cut -d. -f1 | tr -d 'v')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
echo "Node.js $(node -v), npm $(npm -v)"

echo "[3/6] Mengunduh & mem-build source code TripNusa dari GitHub..."
if [ -d "${APP_DIR}/.git" ]; then
  git -C "${APP_DIR}" fetch origin
  git -C "${APP_DIR}" reset --hard origin/main
else
  rm -rf "${APP_DIR}"
  git clone "${REPO_URL}" "${APP_DIR}"
fi

cd "${APP_DIR}"
# Gunakan origin yang sama (relatif) agar Vue memanggil /api PocketBase lewat Caddy
cat > .env <<EOF
VITE_POCKETBASE_URL=/
VITE_WHATSAPP_ADMIN=6281234567890
EOF

npm install --no-audit --no-fund
npm run build

mkdir -p "${WEB_ROOT}"
rm -rf "${WEB_ROOT:?}"/*
cp -r "${APP_DIR}/dist/"* "${WEB_ROOT}/"

echo "[4/6] Menginstal & mengonfigurasi PocketBase..."
mkdir -p "${PB_DIR}"
if [ ! -f "${PB_DIR}/pocketbase" ]; then
  PB_ZIP_URL="$(curl -fsSL https://api.github.com/repos/pocketbase/pocketbase/releases/latest \
    | grep -Eo 'https://[^"]+linux_amd64\.zip' | head -n 1 || true)"
  if [ -z "${PB_ZIP_URL}" ]; then
    PB_ZIP_URL="https://github.com/pocketbase/pocketbase/releases/download/v${PB_FALLBACK_VER}/pocketbase_${PB_FALLBACK_VER}_linux_amd64.zip"
  fi
  echo "Mengunduh PocketBase dari: ${PB_ZIP_URL}"
  curl -fsSL "${PB_ZIP_URL}" -o /tmp/pocketbase.zip
  unzip -oq /tmp/pocketbase.zip -d "${PB_DIR}"
  chmod +x "${PB_DIR}/pocketbase"
  rm -f /tmp/pocketbase.zip
fi

cat > /etc/systemd/system/pocketbase.service <<EOF
[Unit]
Description=PocketBase Service for TripNusa
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=${PB_DIR}
ExecStart=${PB_DIR}/pocketbase serve --http=127.0.0.1:8090
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable pocketbase
systemctl restart pocketbase

echo "[5/6] Menginstal & mengonfigurasi Caddy Web Server..."
if ! command -v caddy >/dev/null 2>&1; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
  apt-get update -y
  apt-get install -y caddy
fi

cat > /etc/caddy/Caddyfile <<EOF
${DOMAIN} {
    encode gzip

    handle /api/* {
        reverse_proxy 127.0.0.1:8090
    }

    handle /_/* {
        reverse_proxy 127.0.0.1:8090
    }

    handle {
        root * ${WEB_ROOT}
        try_files {path} /index.html
        file_server
    }
}
EOF

systemctl enable caddy
systemctl restart caddy

echo "[6/6] Verifikasi layanan..."
sleep 2
systemctl is-active --quiet pocketbase && echo " - PocketBase : AKTIF (127.0.0.1:8090)"
systemctl is-active --quiet caddy && echo " - Caddy      : AKTIF (${DOMAIN})"

echo ""
echo "=========================================="
echo "  DEPLOYMENT SELESAI!                     "
echo "=========================================="
echo "File statis web : ${WEB_ROOT}"
echo "Skema PocketBase: ${APP_DIR}/pocketbase/pb_schema.json"
echo ""
echo "Langkah terakhir:"
echo "1. Jika memakai IP bersama awan.co.id:"
echo "   - Hubungkan domain di tab 'Domain' (arahkan ke port 80), ATAU"
echo "   - Buat Port Forwarding di awan.co.id ke port internal 80 VPS."
echo "2. Buka halaman Admin PocketBase di http://<DOMAIN-ANDA>/_/ untuk"
echo "   membuat akun Superuser & import ${APP_DIR}/pocketbase/pb_schema.json."
echo "=========================================="
