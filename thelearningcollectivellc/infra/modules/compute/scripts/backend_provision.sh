#!/bin/bash
set -euo pipefail

# Backend Provisioning Script for Azure Linux Virtual Machine / Scale Set
# The Learning Collective LLC

echo "=========================================================="
echo "Starting Backend Provisioning Script"
echo "=========================================================="

export DEBIAN_FRONTEND=noninteractive

# Update package repository
apt-get update -y
apt-get install -y apt-transport-https ca-certificates curl gnupg lsb-release jq

# Install Docker Engine & Compose plugin
if ! command -v docker &> /dev/null; then
    echo "Installing Docker..."
    install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    chmod a+r /etc/apt/keyrings/docker.gpg

    echo \
      "deb [arch=\"$(dpkg --print-architecture)\" signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
      $(. /etc/os-release && echo \"$VERSION_CODENAME\") stable" | \
      tee /etc/apt/sources.list.d/docker.list > /dev/null

    apt-get update -y
    apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
    systemctl enable docker
    systemctl start docker
fi

# Directory setup for backend application
APP_DIR="/opt/thelearningcollective/backend"
mkdir -p "$APP_DIR"
cd "$APP_DIR"

# Write systemd service or Docker container run
echo "Configuring Backend application service..."

# Fetch environment variables passed via Terraform template or Azure instance metadata
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_USER="${DB_USER:-tlc_user}"
DB_PASSWORD="${DB_PASSWORD:-tlc_secure_password}"
DB_NAME="${DB_NAME:-tlc_db}"
APP_ENV="${APP_ENV:-production}"
PORT="${PORT:-8080}"

cat <<EOF > "$APP_DIR/.env"
PORT=${PORT}
APP_ENV=${APP_ENV}
DB_HOST=${DB_HOST}
DB_PORT=${DB_PORT}
DB_USER=${DB_USER}
DB_PASSWORD=${DB_PASSWORD}
DB_NAME=${DB_NAME}
DB_SSLMODE=require
EOF

# Setup systemd service for containerized backend
cat <<EOF > /etc/systemd/system/tlc-backend.service
[Unit]
Description=The Learning Collective Backend Service
After=docker.service
Requires=docker.service

[Service]
TimeoutStartSec=0
Restart=always
WorkingDirectory=$APP_DIR
ExecStartPre=-/usr/bin/docker stop tlc-backend
ExecStartPre=-/usr/bin/docker rm tlc-backend
ExecStart=/usr/bin/docker run --name tlc-backend \
  --env-file $APP_DIR/.env \
  -p ${PORT}:${PORT} \
  --restart unless-stopped \
  ghcr.io/thelearningcollectivellc/backend:latest
ExecStop=/usr/bin/docker stop tlc-backend

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
# systemctl enable tlc-backend
# systemctl restart tlc-backend || true

echo "Backend provisioning completed successfully."
