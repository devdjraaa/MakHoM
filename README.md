# MakHom

Application web Next.js (App Router, TypeScript, Tailwind CSS).

## Développement local

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000.

## Déploiement sur le VPS

Le serveur fait tourner l'application avec **PM2** (sur le port 3000, en local) derrière **Nginx** (port 80).

### 1. Première installation (une seule fois, en root)

```bash
ssh root@<IP_DU_VPS>
curl -fsSL https://raw.githubusercontent.com/devdjraaa/MakHoM/main/deploy/setup-vps.sh -o setup-vps.sh
bash setup-vps.sh
```

Le script installe Node.js 22, PM2, Nginx et le pare-feu, clone le dépôt dans
`/home/novafriq/MakHom`, compile et démarre l'application.

> Si le dépôt est privé, clonez-le d'abord à la main (avec un jeton ou une clé SSH),
> puis relancez le script.

### 2. Mises à jour

```bash
ssh novafriq@<IP_DU_VPS>
bash ~/MakHom/deploy/deploy.sh
```

### 3. Nom de domaine (plus tard)

1. Faites pointer le domaine (enregistrement A) vers l'IP du VPS.
2. Remplacez `server_name _;` par votre domaine dans `/etc/nginx/sites-available/makhom`.
3. Activez le HTTPS :

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d votredomaine.com -d www.votredomaine.com
```

## Commandes utiles sur le serveur

- `pm2 status` : état de l'application
- `pm2 logs makhom` : journaux
- `curl http://127.0.0.1:3000/api/health` : vérification
