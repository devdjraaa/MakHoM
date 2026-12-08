#!/usr/bin/env bash
# Mise à jour de MakHom : à lancer en tant que novafriq à chaque nouvelle version.
#   bash ~/MakHom/deploy/deploy.sh
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Récupération des dernières modifications"
git pull --ff-only

echo "==> Installation des dépendances"
npm ci

echo "==> Compilation"
npm run build

echo "==> (Re)démarrage"
if pm2 describe makhom >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs
else
  pm2 start ecosystem.config.cjs
fi
pm2 save

echo "==> Vérification"
sleep 3
curl -fsS http://127.0.0.1:3000/api/health && echo " — MakHom est en ligne."
