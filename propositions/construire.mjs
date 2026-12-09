/*
 * Construit le site statique dans public/ :
 *   index.html                       la page d'accueil du site : la version retenue
 *   propositions/index.html          la page de choix des maquettes
 *   propositions/<id>/index.html     une page par maquette (et propositions/transitions : les transitions d'accueil)
 * Toutes les pages partagent public/assets/ (photos, polices, scripts, styles).
 * Usage : node propositions/construire.mjs
 * Prérequis (une fois) : python propositions/outils/photos.py et node propositions/outils/preparer.mjs.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cheminAssets, echap, icones, logement, lieu, page, photo, prix } from './partiels.mjs';
import visite from './modeles/01-visite.mjs';
import arche from './modeles/02-arche.mjs';
import courbe from './modeles/03-courbe.mjs';
import carnet from './modeles/04-carnet.mjs';
import pagne from './modeles/05-pagne.mjs';
import simples from './modeles/simples.mjs';
import retenue from './modeles/retenue.mjs';
import transitions from './modeles/transitions.mjs';

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const SORTIE = join(PUBLIC, 'propositions');
const animes = [visite, arche, courbe, carnet, pagne];
const tous = [...animes, ...simples];

function ecrire(fichier, html, nom) {
  // Garde-fous : aucune ressource d'un autre site, aucune animation en boucle, un seul titre principal.
  // Seuls comptent ce que la page charge (src, et href des <link>) ; les liens à cliquer (<a>) peuvent mener ailleurs.
  // Le lien « canonical » n'est pas chargé : il donne l'adresse officielle de la page aux moteurs de recherche.
  const charge = html.replace(/<link rel="canonical" href="[^"]*">/g, '');
  if (/src="https?:\/\//.test(charge) || /<link[^>]+href="https?:\/\//.test(charge)) throw new Error(`${nom} : ressource externe`);
  if (/infinite/.test(html)) throw new Error(`${nom} : animation en boucle`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(`${nom} : il faut un seul h1`);
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier, html);
  console.log(nom, Math.round(html.length / 1024), 'Ko');
}

// Page d'accueil du site : la version retenue, sans étiquette de maquette, référençable.
cheminAssets('assets');
ecrire(join(PUBLIC, 'index.html'), page({ ...retenue, maquette: false, corps: retenue.corps() }), 'index.html (accueil du site)');

// Maquettes, deux niveaux sous public/.
cheminAssets('../../assets');
[retenue, transitions, ...tous].forEach((m) => {
  const i = tous.indexOf(m);
  const html = page({ ...m, numero: String(i + 1).padStart(2, '0'), total: tous.length, corps: m.corps() });
  ecrire(join(SORTIE, m.id, 'index.html'), html, `propositions/${m.id}/index.html`);
});

// Page de choix, un niveau sous public/.
cheminAssets('../assets');

const carte = (m, i, num = String(i + 1).padStart(2, '0')) => `<li><a class="choix" href="${m.id}/index.html">
  <figure>${photo(m.vignette, '', { sizes: '(max-width: 700px) 92vw, 380px' })}</figure>
  <div><p class="choix-num">${num}</p><h3>${m.nom}</h3><p>${echap(m.resume)}</p>${m.signature ? `<p class="choix-signature">${echap(m.signature)}</p>` : ''}</div>
</a></li>`;

const index = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Propositions · ${logement.marque}</title>
<meta name="description" content="Propositions de site pour l’appartement meublé de ${lieu}.">
<meta name="robots" content="noindex, nofollow">
${icones('../assets')}
<link rel="stylesheet" href="../assets/polices/polices.css">
<style>
:root{--fond:#f4f3f0;--texte:#18181b;--doux:#5d5d63;--ligne:#e2e0db;--carte:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--fond);color:var(--texte);font:400 1.0625rem/1.55 'Geist',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.page{max-width:1240px;margin:0 auto;padding:56px clamp(16px,4vw,48px) 96px}
h1{font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.05;letter-spacing:-.025em;margin:8px 0 16px;font-weight:600}
.intro{color:var(--doux);max-width:62ch}
.faits{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;padding:0;list-style:none}
.faits li{padding:6px 12px;border:1px solid var(--ligne);border-radius:999px;background:var(--carte);font-size:.875rem}
h2{font-size:1.375rem;font-weight:600;margin:64px 0 6px;letter-spacing:-.01em}
.sous{color:var(--doux);margin:0 0 24px}
ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.choix{display:grid;height:100%;grid-template-rows:auto 1fr;background:var(--carte);border:1px solid var(--ligne);border-radius:16px;overflow:hidden;text-decoration:none;color:inherit;transition:border-color .2s,box-shadow .2s}
.choix:hover{border-color:#b9b6ae;box-shadow:0 12px 32px -20px rgb(0 0 0/.35)}
.choix:focus-visible{outline:2px solid var(--texte);outline-offset:3px}
.retenue{grid-template-columns:minmax(0,520px)}.retenue .choix{border:2px solid var(--texte)}
figure{margin:0}.choix img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;height:auto}
.choix div{padding:18px 20px 22px}
.choix-num{margin:0;font:500 .8125rem/1 'Geist Mono',ui-monospace,monospace;color:var(--doux)}
.choix h3{margin:8px 0 6px;font-size:1.375rem;font-weight:600;letter-spacing:-.01em}
.choix p{margin:0}
.choix div > p:nth-of-type(2){color:var(--doux);font-size:.9375rem}
.choix-signature{margin-top:12px!important;font-size:.8125rem;font-weight:500;display:inline-block;padding:4px 10px;border-radius:999px;background:#efece6}
.note{margin-top:64px;padding-top:24px;border-top:1px solid var(--ligne);color:var(--doux);font-size:.9375rem;max-width:72ch}
</style>
</head>
<body>
<main class="page">
  <p class="choix-num">${logement.marque} · propositions de site</p>
  <h1>${logement.type} à ${lieu.replace('Abomey-Calavi', '<span style="white-space:nowrap">Abomey-Calavi</span>')}</h1>
  <p class="intro">La version retenue est en tête. Dessous, les dix propositions de départ, construites sur le même contenu, tiré du contrat de location et des photos : cinq animées au défilement, cinq volontairement très simples.</p>
  <ul class="faits"><li>${prix} par jour</li><li>${logement.capacite} personnes au plus</li><li>Cour, jardin, 1 véhicule</li><li>Électricité selon compteur</li><li>Réservation par WhatsApp</li></ul>
  <h2>Version retenue</h2><p class="sous">L’en-tête et l’accueil fixe de la proposition 01 « Visite », ouvert par la transition « Volets », puis la proposition 05 « Pagne » avec la galerie courbe de la proposition 03. Une seule police, Geist. Photos entières, et en grand au clic.</p>
  <ol class="retenue">${carte(retenue, 0, 'Version retenue · 05 + 03')}</ol>
  <h2>Transitions d’accueil</h2><p class="sous">${transitions.transitions.length} façons de faire apparaître l’accueil de la version retenue ; la 06 « Volets » est retenue. Une barre en bas de l’écran passe de l’une à l’autre et la rejoue.</p>
  <ol class="retenue">${carte(transitions, 0, `À comparer · ${transitions.transitions.length} transitions`)}</ol>
  <h2>Propositions animées</h2><p class="sous">Défilement doux et effets pilotés par le défilement (scroll scrub).</p>
  <ol>${animes.map(carte).join('')}</ol>
  <h2>Modèles très simples</h2><p class="sous">Aucune animation, aucun effet : une page claire.</p>
  <ol start="6">${simples.map((m, i) => carte(m, i + animes.length)).join('')}</ol>
  <p class="note">Maquettes de travail, non référencées par les moteurs de recherche. La version retenue est en ligne comme page d’accueil du site. Les originaux des photos et quelques précisions restent à fournir.</p>
</main>
</body>
</html>
`;
writeFileSync(join(SORTIE, 'index.html'), index);
console.log('propositions/index.html');
