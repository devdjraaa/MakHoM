/*
 * Prépare les fichiers servis par les propositions, sans aucune dépendance npm :
 *   - polices : téléchargées une fois depuis Google Fonts, servies par le site (aucune requête externe au chargement)
 *   - scripts : GSAP, ScrollTrigger et Lenis copiés dans le site
 * Usage : node propositions/outils/preparer.mjs [polices|scripts]
 * Les photos se préparent avec Pillow : python propositions/outils/photos.py
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ASSETS = join(RACINE, 'public', 'propositions', 'assets');
const quoi = process.argv[2];

// Familles et axes demandés à Google Fonts (jeu latin seulement : il couvre le français, « œ » et les espaces fines compris).
const FAMILLES = [
  'Instrument+Serif:ital@0;1',
  'Geist:wght@300..700',
  'Geist+Mono:wght@400..500',
  'Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600',
  'Hanken+Grotesk:wght@300..700',
  'Syne:wght@400..800',
  'Libre+Caslon+Display',
  'IBM+Plex+Mono:wght@400',
  'Archivo:wdth,wght@62..125,300..900',
];
const NAVIGATEUR = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

async function polices() {
  const sortie = join(ASSETS, 'polices');
  mkdirSync(sortie, { recursive: true });
  const url = `https://fonts.googleapis.com/css2?${FAMILLES.map((f) => `family=${f}`).join('&')}&display=swap`;
  const css = await (await fetch(url, { headers: { 'User-Agent': NAVIGATEUR } })).text();
  const blocs = [...css.matchAll(/\/\*\s*latin\s*\*\/\s*(@font-face\s*{[^}]+})/g)].map((m) => m[1]);
  if (!blocs.length) throw new Error('aucune police latine dans la réponse de Google Fonts');
  let local = '/* Polices servies par le site (licence SIL Open Font License 1.1). Fichier généré par outils/preparer.mjs. */\n';
  for (const bloc of blocs) {
    const famille = bloc.match(/font-family:\s*'([^']+)'/)[1];
    const style = bloc.match(/font-style:\s*(\w+)/)[1];
    const source = bloc.match(/url\((https:[^)]+\.woff2)\)/)[1];
    const fichier = `${famille.toLowerCase().replace(/\s+/g, '-')}-${style}.woff2`;
    if (!existsSync(join(sortie, fichier))) {
      const octets = Buffer.from(await (await fetch(source)).arrayBuffer());
      writeFileSync(join(sortie, fichier), octets);
      console.log('police', fichier, Math.round(octets.length / 1024), 'Ko');
    }
    local += bloc.replace(source, fichier).replace(/font-display:\s*\w+/, 'font-display: swap') + '\n';
  }
  writeFileSync(join(sortie, 'polices.css'), local);
}

const SCRIPTS = {
  'gsap.min.js': 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js',
  'ScrollTrigger.min.js': 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js',
  'lenis.min.js': 'https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js',
};

async function scripts() {
  const sortie = join(ASSETS, 'scripts');
  mkdirSync(sortie, { recursive: true });
  for (const [fichier, url] of Object.entries(SCRIPTS)) {
    if (existsSync(join(sortie, fichier))) continue;
    const reponse = await fetch(url);
    if (!reponse.ok) throw new Error(`${url} : ${reponse.status}`);
    const texte = await reponse.text();
    writeFileSync(join(sortie, fichier), texte);
    console.log('script', fichier, Math.round(texte.length / 1024), 'Ko');
  }
}

if (!quoi || quoi === 'scripts') await scripts();
if (!quoi || quoi === 'polices') await polices();
