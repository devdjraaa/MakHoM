#!/usr/bin/env bash
# Préparation du VPS (Ubuntu/Debian), à lancer UNE SEULE FOIS en root :
#   bash setup-vps.sh
set -euo pipefail

APP_USER="novafriq"
REPO_URL="${REPO_URL:-https://github.com/devdjraaa/MakHom.git}"
APP_DIR="/home/${APP_USER}/MakHom"

echo "==> Mise à jour du système"
apt-get update -y && apt-get upgrade -y
apt-get install -y curl git nginx ufw

echo "==> Installation de Node.js 22 et PM2"
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pm2

echo "==> Utilisateur ${APP_USER}"
id "${APP_USER}" >/dev/null 2>&1 || adduser --disabled-password --gecos "" "${APP_USER}"

echo "==> Pare-feu (SSH + HTTP/HTTPS)"
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "==> Récupération du code"
if [ ! -d "${APP_DIR}/.git" ]; then
  sudo -u "${APP_USER}" git clone "${REPO_URL}" "${APP_DIR}"
fi

echo "==> Configuration Nginx"
cp "${APP_DIR}/deploy/nginx-makhom.conf" /etc/nginx/sites-available/makhom
ln -sf /etc/nginx/sites-available/makhom /etc/nginx/sites-enabled/makhom
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

echo "==> Premier déploiement"
sudo -u "${APP_USER}" bash "${APP_DIR}/deploy/deploy.sh"

echo "==> Démarrage automatique de PM2 au boot"
env PATH="$PATH" pm2 startup systemd -u "${APP_USER}" --hp "/home/${APP_USER}"

echo
echo "Terminé. Ouvrez http://$(curl -s https://api.ipify.org || hostname -I | awk '{print $1}')"
