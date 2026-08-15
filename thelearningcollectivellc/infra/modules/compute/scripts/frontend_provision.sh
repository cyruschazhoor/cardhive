#!/bin/bash
set -euo pipefail

# Frontend Provisioning Script for Azure Linux Virtual Machine / Scale Set
# The Learning Collective LLC

echo "=========================================================="
echo "Starting Frontend Provisioning Script"
echo "=========================================================="

export DEBIAN_FRONTEND=noninteractive

# Update packages
apt-get update -y
apt-get install -y apt-transport-https ca-certificates curl gnupg lsb-release jq nginx

# Install Docker Engine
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

APP_DIR="/opt/thelearningcollective/frontend"
mkdir -p "$APP_DIR"
cd "$APP_DIR"

BACKEND_URL="${BACKEND_URL:-http://backend-internal.privatelink.azure.com:8080}"
PORT="${PORT:-3000}"

cat <<EOF > "$APP_DIR/.env"
PORT=${PORT}
NODE_ENV=production
BACKEND_URL=${BACKEND_URL}
EOF

# Setup systemd service for containerized frontend
cat <<EOF > /etc/systemd/system/tlc-frontend.service
[Unit]
Description=The Learning Collective Frontend Service
After=docker.service
Requires=docker.service

[Service]
TimeoutStartSec=0
Restart=always
WorkingDirectory=$APP_DIR
ExecStartPre=-/usr/bin/docker stop tlc-frontend
ExecStartPre=-/usr/bin/docker rm tlc-frontend
ExecStart=/usr/bin/docker run --name tlc-frontend \
  --env-file $APP_DIR/.env \
  -p ${PORT}:${PORT} \
  --restart unless-stopped \
  ghcr.io/thelearningcollectivellc/frontend:latest
ExecStop=/usr/bin/docker stop tlc-frontend

[Install]
WantedBy=multi-user.target
EOF

# Configure reverse proxy via Nginx
cat <<EOF > /etc/nginx/sites-available/default
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location /healthz {
        access_log off;
        return 200 "healthy\n";
    }
}
EOF

systemctl daemon-reload
systemctl restart nginx
# systemctl enable tlc-frontend
# systemctl restart tlc-frontend || true

echo "Frontend provisioning completed successfully."
