/* Morceaux de page communs aux propositions. Les faits viennent de donnees.mjs, rien n'est écrit en dur ailleurs. */
import { existsSync, readFileSync } from 'node:fs';
import { adresseSite, conditions, credit, essentiel, faq, fcfa, lieu, logement, mesure, partage, pieces } from './donnees.mjs';

const manifeste = JSON.parse(readFileSync(new URL('./photos.json', import.meta.url), 'utf8'));
// Chemin relatif vers public/assets, selon l'emplacement de la page construite :
// « assets » pour la page d'accueil, « ../assets » pour la page de choix, « ../../assets » pour une proposition.
export let ASSETS = '../assets';
export function cheminAssets(chemin) { ASSETS = chemin; }
export const prix = fcfa(logement.prixJour);

/** Icônes de l'onglet et de l'écran d'accueil (fichiers créés par outils/partage.py). */
export const icones = (assets = ASSETS) => `<link rel="icon" href="${assets}/icones/favicon.ico" sizes="32x32">
<link rel="icon" href="${assets}/icones/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${assets}/icones/apple-touch-icon.png">`;

/** Aperçu du lien quand on l'envoie (WhatsApp, Facebook, LinkedIn, X) : titre, description et image (donnees.mjs). */
if (!existsSync(new URL(`../public/assets/partage/${partage.photo}.jpg`, import.meta.url))) {
  throw new Error(`image d'aperçu absente : lancer « python propositions/outils/partage.py ${partage.photo} »`);
}
function apercu({ titre, description, enLigne }) {
  return `<meta property="og:type" content="website">
<meta property="og:site_name" content="${echap(logement.marque)}">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${echap(titre)}">
<meta property="og:description" content="${echap(description)}">
${enLigne ? `<meta property="og:url" content="${adresseSite}">
<link rel="canonical" href="${adresseSite}">
` : ''}<meta property="og:image" content="${adresseSite}assets/partage/${partage.photo}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${echap(partage.alt)}">
<meta name="twitter:card" content="summary_large_image">`;
}
export { conditions, essentiel, faq, fcfa, lieu, logement, pieces };

export const echap = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Photo en WebP, trois largeurs, dimensions écrites pour une mise en page stable. */
export function photo(nom, alt, { sizes = '100vw', classe = '', prioritaire = false, impatient = false, attrs = '' } = {}) {
  const m = manifeste[nom];
  if (!m) throw new Error(`photo inconnue : ${nom}`);
  const srcset = m.tailles.map((w) => `${ASSETS}/photos/${nom}-${w}.webp ${w}w`).join(', ');
  const max = Math.max(...m.tailles);
  const chargement = prioritaire ? 'fetchpriority="high"' : impatient ? 'loading="eager"' : 'loading="lazy"';
  return `<img src="${ASSETS}/photos/${nom}-${max}.webp" srcset="${srcset}" sizes="${sizes}" width="${m.largeur}" height="${m.hauteur}" alt="${echap(alt)}" ${chargement} decoding="async"${classe ? ` class="${classe}"` : ''}${attrs ? ` ${attrs}` : ''}>`;
}

/** Dimensions d'origine d'une photo. */
export const dims = (nom) => manifeste[nom];
/** Fichier le plus grand d'une photo : ouvert tel quel sans JavaScript. */
export const grande = (nom) => `${ASSETS}/photos/${nom}-${Math.max(...manifeste[nom].tailles)}.webp`;

/**
 * Photo cliquable qui s'ouvre en grand (assets/zoom.js). Sans JavaScript, le lien ouvre simplement l'image.
 * Le nom accessible annonce l'action, puis décrit la photo.
 */
export function lienZoom(nom, alt, { classe = '', ...options } = {}) {
  return `<a class="zoomable${classe ? ` ${classe}` : ''}" href="${grande(nom)}" data-zoom="${nom}" aria-haspopup="dialog"><span class="visuellement-cache">Agrandir la photo : </span>${photo(nom, alt, options)}<span class="loupe" aria-hidden="true">${icone('agrandir')}</span></a>`;
}

/** Galerie lue par assets/zoom.js : les six pièces dans l'ordre de la visite. */
export function galerieJson() {
  const liste = pieces.map((p) => {
    const m = manifeste[p.photo];
    return {
      nom: p.photo,
      src: grande(p.photo),
      srcset: m.tailles.map((w) => `${ASSETS}/photos/${p.photo}-${w}.webp ${w}w`).join(', '),
      largeur: m.largeur,
      hauteur: m.hauteur,
      alt: p.alt,
      titre: p.nom,
      texte: p.texte,
    };
  });
  // « < » échappé : le texte ne peut pas fermer la balise script.
  return `<script type="application/json" id="galerie">${JSON.stringify(liste).replace(/</g, '\\u003c')}</script>`;
}

/** Pictogrammes (tracés de Lucide, licence ISC), un seul exemplaire par page. */
const TRACES = {
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  fleche: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  bas: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  personnes: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  canape: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>',
  arbres: '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
  voiture: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  menage: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  lieu: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  coche: '<path d="M20 6 9 17l-5-5"/>',
  agrandir: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
  fermer: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  precedent: '<path d="m15 18-6-6 6-6"/>',
  suivant: '<path d="m9 18 6-6-6-6"/>',
};
const ICONES_ESSENTIEL = ['personnes', 'canape', 'arbres', 'voiture', 'wifi', 'menage'];

export const icone = (nom, classe = 'i') => `<svg class="${classe}" aria-hidden="true"><use href="#i-${nom}"/></svg>`;
const sprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(TRACES)
    .map(([n, t]) => `<symbol id="i-${n}" viewBox="0 0 24 24">${t}</symbol>`)
    .join('')}</svg>`;

/* ---------- Actions : un seul libellé principal partout, une action secondaire ---------- */
export const LIBELLE = 'Réserver mes dates';
const waStatique = (texte) => `https://wa.me/${logement.whatsapp}?text=${encodeURIComponent(texte)}`;
export const boutonReserver = (classe = '') => `<a class="btn btn-principal${classe ? ` ${classe}` : ''}" href="#reserver">${LIBELLE}</a>`;
export const boutonQuestion = (classe = '') =>
  `<a class="btn btn-secondaire${classe ? ` ${classe}` : ''}" data-question href="${waStatique(`Bonjour, j’ai une question sur l’appartement de ${lieu}.`)}">${icone('message')}Poser une question</a>`;

/** Ligne de prix sous le titre. La page retenue la donne sans l'électricité, qui reste détaillée dans les tarifs et la FAQ. */
export const ligneTarif = ({ electricite = true } = {}) =>
  `${prix} par jour · jusqu’à ${logement.capacite} personnes${electricite ? ' · électricité selon compteur' : ''}`;

/** En-tête : la marque, quatre ancres, l'action principale. */
export function entete({ classe = 'tete', marque = logement.marque } = {}) {
  return `<header class="${classe}">
  <a class="tete-marque" href="#accueil">${marque}</a>
  <nav class="tete-nav" aria-label="Sections de la page">
    <a href="#visite">Visite</a><a href="#essentiel">L’essentiel</a><a href="#reserver">Tarifs</a><a href="#conditions">Conditions</a><a href="#questions">Questions</a>
  </nav>
  ${boutonReserver('tete-action')}
</header>`;
}

/** Ce qui est compris ou proposé en option, avec pictogrammes. */
export function listeEssentiel(classe = 'essentiel') {
  return `<ul class="${classe}" role="list">${essentiel
    .map((e, i) => `<li>${icone(ICONES_ESSENTIEL[i])}<div><h3>${e.titre}</h3><p>${e.texte}</p></div></li>`)
    .join('')}</ul>`;
}

/** Détail des tarifs, dans l'ordre où le voyageur se pose les questions. */
export const pointsTarif = () => [
  `Acompte d’un tiers à la réservation, solde à la remise des clés.`,
  `Électricité en plus, selon le relevé du compteur.`,
  `Wi-Fi en option : ${fcfa(logement.wifiSemaine)} par semaine.`,
  `Ménage de sortie en option : ${fcfa(logement.menage)}.`,
  `Annulation gratuite jusqu’à ${logement.annulationJours} jours avant l’arrivée.`,
  `Paiement par ${logement.paiements.join(' ou ')}.`,
];
export const listeTarif = (classe = 'tarif-points') => `<ul class="${classe}" role="list">${pointsTarif().map((p) => `<li>${icone('coche')}<span>${p}</span></li>`).join('')}</ul>`;

/** Formulaire d'estimation. Sans JavaScript, il ouvre WhatsApp avec un message simple. */
export function reservation({ titre = 'Vos dates', id = 'resa' } = {}) {
  const options = Array.from({ length: logement.capacite }, (_, i) => `<option value="${i + 1}"${i === 1 ? ' selected' : ''}>${i + 1}</option>`).join('');
  return `<form class="resa" data-resa action="https://wa.me/${logement.whatsapp}" method="get" target="_blank" aria-labelledby="${id}-titre">
  <h3 class="resa-titre" id="${id}-titre">${titre}</h3>
  <input type="hidden" name="text" value="${echap(`Bonjour, je souhaite réserver l’appartement de ${lieu}. Mes dates : `)}">
  <div class="resa-champs">
    <label class="resa-champ">Arrivée<input type="date" data-champ="arrivee" required></label>
    <label class="resa-champ">Départ<input type="date" data-champ="depart" required></label>
    <label class="resa-champ resa-champ--large">Personnes (${logement.capacite} au plus)<select data-champ="personnes">${options}</select></label>
  </div>
  <fieldset class="resa-options">
    <legend>Options</legend>
    <label class="resa-option"><input type="checkbox" data-champ="wifi"><span>Wi-Fi<small>${fcfa(logement.wifiSemaine)} / semaine</small></span></label>
    <label class="resa-option"><input type="checkbox" data-champ="menage"><span>Ménage de sortie<small>${fcfa(logement.menage)}</small></span></label>
  </fieldset>
  <div class="resa-recap" data-recap aria-live="polite"><p class="resa-attente">Choisissez vos dates : le montant s’affiche ici, acompte compris.</p></div>
  <p class="resa-erreur" data-erreur role="alert"></p>
  <button type="submit" class="btn btn-principal">${icone('message')}${LIBELLE}</button>
  <p class="resa-note">La demande s’ouvre dans WhatsApp, prête à envoyer. L’hôte confirme la disponibilité. Montant indicatif, hors électricité.</p>
</form>`;
}

export function listeConditions(classe = 'conditions') {
  return `<div class="${classe}">${conditions
    .map((c) => `<div class="condition"><h3>${c.titre}</h3><ul role="list">${c.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>`)
    .join('')}</div>`;
}

export function listeFaq(classe = 'faq-liste') {
  return `<div class="${classe}">${faq.map((f) => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('')}</div>`;
}

export const notePrivee = 'Adresse exacte transmise à la confirmation de la réservation.';

export function piedDePage({ classe = 'pied' } = {}) {
  return `<footer class="${classe}">
  <div class="pied-haut">
    <p class="pied-marque">${logement.marque}</p>
    <p>${logement.type} · ${lieu}, ${logement.pays}</p>
    <p class="pied-note">${icone('lieu')}${notePrivee}</p>
  </div>
  <div class="pied-actions">${boutonReserver()}${boutonQuestion()}</div>
  <p class="pied-bas">© 2026 ${logement.marque} · by <a href="${credit.adresse}" target="_blank" rel="noopener">${credit.nom}<span class="visuellement-cache"> (s’ouvre dans un nouvel onglet)</span></a></p>
</footer>`;
}

const flottant = () =>
  `<a class="flottant" data-question href="${waStatique(`Bonjour, j’ai une question sur l’appartement de ${lieu}.`)}">${icone('message')}Poser une question</a>`;

/**
 * Bandeau d'accord pour la mesure d'audience, caché jusqu'à ce que assets/mesure.js l'ouvre.
 * Refuser est aussi simple qu'accepter : deux boutons de même taille, côte à côte.
 */
const choixMesure = () => `<section class="choix-mesure" id="choix-mesure" aria-labelledby="choix-mesure-titre" hidden>
  <p class="choix-mesure-titre" id="choix-mesure-titre">Mesure d’audience</p>
  <p>Avec votre accord, Google Analytics compte les visites du site (cookies de mesure). Si vous refusez, rien n’est mesuré. Lien « Cookies » en bas de page pour changer d’avis.</p>
  <div class="choix-mesure-actions">
    <button type="button" class="btn btn-secondaire" data-mesure="non">Refuser</button>
    <button type="button" class="btn btn-principal" data-mesure="oui">Accepter</button>
  </div>
</section>`;

/**
 * Page complète.
 * anime : charge GSAP, ScrollTrigger, Lenis et mouvement.js ; `script` est le corps de la fonction d'animation,
 * appelée avec (gsap, ScrollTrigger, lenis).
 */
export function page({ id, numero, total, nom, titre, description, theme, css, corps, script = '', anime = false, zoom = false, badge = '', maquette = true, polices = [] }) {
  // Mesure d'audience : sur la page en ligne seulement (jamais sur les maquettes), et si l'identifiant est renseigné.
  const mesurer = !maquette && Boolean(mesure.google);
  const donnees = { prixJour: logement.prixJour, wifiSemaine: logement.wifiSemaine, menage: logement.menage, capacite: logement.capacite, whatsapp: logement.whatsapp, lieu, ...(mesurer ? { mesure: mesure.google } : {}) };
  const tete = anime
    ? `<script>document.documentElement.className='js'+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':' anim');setTimeout(function(){if(!window.__mouvementPret)document.documentElement.classList.remove('anim')},2500)</script>`
    : `<script>document.documentElement.className='js'</script>`;
  const fichiers = [...(anime ? ['scripts/gsap.min.js', 'scripts/ScrollTrigger.min.js', 'scripts/lenis.min.js', 'mouvement.js'] : []), 'commun.js', ...(zoom ? ['zoom.js'] : []), ...(mesurer ? ['mesure.js'] : [])];
  const scripts = fichiers.map((s) => `<script src="${ASSETS}/${s}" defer></script>`).join('\n');
  // Pages animées : les scripts sont chargés avant les photos. Sinon les photos passent devant et, sur une connexion
  // lente, les scripts arrivent après le délai de secours : la page reste alors sans animation. Puis les polices indiquées.
  const precharges = [
    ...(anime ? fichiers : []).map((s) => `<link rel="preload" href="${ASSETS}/${s}" as="script">\n`),
    ...polices.map((f) => `<link rel="preload" href="${ASSETS}/polices/${f}" as="font" type="font/woff2" crossorigin>\n`),
  ].join('');
  // Site en ligne (maquette: false) : pas d'étiquette de retour aux propositions, page référençable.
  const etiquette = !maquette
    ? ''
    : badge
      ? `<a class="maquette" href="../index.html" aria-label="Retour aux propositions (${echap(badge)})">← <b>${badge}</b></a>`
      : `<a class="maquette" href="../index.html" aria-label="Retour aux propositions (proposition ${numero} sur ${total} : ${nom})">← <span>Proposition&nbsp;</span><b>${numero}/${total}</b>&nbsp;${nom}</a>`;
  // Si mouvement.js n'a pas pu se charger, rien n'est lancé : la page reste statique et lisible (« anim » retirée après 2,5 s).
  const init = anime && script ? `<script>document.addEventListener('DOMContentLoaded',function(){if(window.MakHomMouvement)window.MakHomMouvement(function(gsap,ScrollTrigger,lenis){${script}})})</script>` : '';
  return `<!doctype html>
<html lang="fr" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${echap(titre)}</title>
<meta name="description" content="${echap(description)}">
<meta name="robots" content="${maquette ? 'noindex, nofollow' : 'index, follow'}">
<meta name="theme-color" content="${theme}">
<meta name="referrer" content="strict-origin-when-cross-origin">
${apercu({ titre, description, enLigne: !maquette })}
${icones()}
${tete}
${precharges}<link rel="stylesheet" href="${ASSETS}/polices/polices.css">
<link rel="stylesheet" href="${ASSETS}/commun.css">
<style>${css}</style>
</head>
<body>
<a class="saut" href="#contenu">Aller au contenu</a>
${sprite()}
${corps}
${flottant()}
${mesurer ? `${choixMesure()}\n` : ''}${etiquette}
<script type="application/json" id="donnees">${JSON.stringify(donnees)}</script>
${scripts}
${init}
</body>
</html>
`;
}
