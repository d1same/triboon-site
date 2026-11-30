#!/usr/bin/env sh
# Triboon 1-Command Installer (Linux / macOS / VPS / Raspberry Pi)
# Usage: curl -fsSL https://triboon-site.vercel.app/install.sh | sh
set -eu

INSTALL_DIR="${TRIBOON_DIR:-$HOME/triboon}"
COMPOSE_URL="${TRIBOON_COMPOSE_URL:-https://triboon-site.vercel.app/docker-compose.yml}"

echo "=== Triboon Installer ==="

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed yet."
  echo "Install Docker first: https://docs.docker.com/get-docker/"
  exit 1
fi

if docker compose version >/dev/null 2>&1; then
  COMPOSE_CMD="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE_CMD="docker-compose"
else
  echo "Docker Compose was not found. Install the Docker Compose plugin and re-run."
  exit 1
fi

mkdir -p "$INSTALL_DIR"
cd "$INSTALL_DIR"

if [ ! -f docker-compose.yml ]; then
  echo "Downloading docker-compose.yml into $INSTALL_DIR..."
  curl -fsSL "$COMPOSE_URL" -o docker-compose.yml
else
  echo "Keeping existing $INSTALL_DIR/docker-compose.yml"
fi

echo "Pulling latest Triboon image and starting container..."
$COMPOSE_CMD pull
$COMPOSE_CMD up -d

HOST_IP="$(hostname -I 2>/dev/null | awk '{print $1}' || true)"
echo ""
echo "Triboon is running!"
echo "  Local:   http://localhost:7777"
if [ -n "$HOST_IP" ]; then
  echo "  Network: http://${HOST_IP}:7777"
fi
echo "  Folder:  $INSTALL_DIR"
echo ""
echo "Open the URL above to create your admin account."
