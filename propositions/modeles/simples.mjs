/*
 * Cinq modèles très simples : aucune animation, aucun effet. Une page claire, les photos, les prix, le formulaire.
 * Seul script : l'estimation du séjour et le lien WhatsApp (commun.js).
 */
import { boutonQuestion, boutonReserver, ligneTarif, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

const titre = `${logement.type} à ${lieu} · ${logement.marque}`;
const description = `Appartement meublé à Zopah, Abomey-Calavi, pour ${logement.capacite} personnes au plus, avec cour, jardin et stationnement. ${prix} par jour.`;

const enteteSimple = () => `<header class="tete"><a class="tete-marque" href="#accueil">${logement.marque}</a>${boutonReserver('tete-action')}</header>`;
const photos = (sizes) => pieces.map((p) => `<figure class="photo">${photo(p.photo, p.alt, { sizes })}<figcaption><strong>${p.nom}.</strong> ${p.texte}</figcaption></figure>`).join('');

const sections = ({ sizes = '(max-width: 760px) 92vw, 360px', h = 'h2' } = {}) => `
  <section id="essentiel" aria-labelledby="t-essentiel"><${h} id="t-essentiel">L’essentiel</${h}>${listeEssentiel()}</section>
  <section id="visite" aria-labelledby="t-visite"><${h} id="t-visite">Les photos</${h}><div class="photos">${photos(sizes)}</div></section>
  <section id="reserver" aria-labelledby="t-reserver"><${h} id="t-reserver">Tarifs et réservation</${h}><p class="prix">${prix} <span>par jour</span></p>${listeTarif()}<div class="carte">${reservation()}</div></section>
  <section id="conditions" aria-labelledby="t-conditions"><${h} id="t-conditions">Conditions</${h}>${listeConditions()}</section>
  <section id="questions" aria-labelledby="t-questions"><${h} id="t-questions">Questions</${h}>${listeFaq()}</section>`;

/** Base des modèles en une colonne. */
const cssColonne = `
.tete{display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:760px;margin:0 auto;padding:16px var(--gouttiere)}
.tete-marque{font-family:var(--police-titre);font-size:1.375rem;font-weight:600;text-decoration:none;min-height:44px;display:flex;align-items:center}
.colonne{max-width:760px;margin:0 auto;padding:0 var(--gouttiere) 64px}
.accueil{padding:40px 0 32px}
.accueil h1{font-family:var(--police-titre);font-size:clamp(2.2rem,6vw,3.4rem);line-height:1.08;margin:8px 0 16px}
.lieu{color:var(--doux)}
.tarif{font-weight:500;margin-top:4px}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.btn-secondaire{color:var(--texte)}
.une img{width:100%;border-radius:var(--rayon)}
section{padding-top:56px}
section > h2{font-family:var(--police-titre);font-size:1.75rem;line-height:1.2;margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid var(--ligne)}
.essentiel{display:grid;grid-template-columns:1fr 1fr;gap:20px 28px}
.essentiel li{display:flex;gap:12px}
.essentiel .i{margin-top:3px;color:var(--doux)}
.essentiel h3{font-family:var(--police-texte);font-size:1rem;font-weight:600}
.essentiel p{color:var(--doux);font-size:.9375rem}
.photos{display:grid;grid-template-columns:1fr 1fr;gap:28px 20px}
.photo img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:var(--rayon)}
.photo figcaption{margin-top:8px;font-size:.9375rem;color:var(--doux)}
.photo figcaption strong{color:var(--texte);font-weight:600}
.prix{font-family:var(--police-titre);font-size:2rem;font-weight:600;line-height:1.2}
.prix span{font-size:1rem;font-weight:400;color:var(--doux)}
.tarif-points{display:grid;gap:8px;margin:16px 0 28px}
.tarif-points li{display:flex;gap:10px}
.tarif-points .i{margin-top:3px;color:var(--doux)}
.carte{border:1px solid var(--ligne);border-radius:var(--rayon);padding:24px;background:var(--surface)}
.resa-titre{font-family:var(--police-titre);font-size:1.25rem;font-weight:600}
.conditions{display:grid;gap:24px}
.condition h3{font-family:var(--police-texte);font-size:1.0625rem;font-weight:600;margin-bottom:8px}
.condition ul{padding-left:1.2em;display:grid;gap:6px;color:var(--doux)}
.pied{max-width:760px;margin:0 auto;padding:40px var(--gouttiere) 96px;border-top:1px solid var(--ligne);display:grid;gap:20px}
.pied-marque{font-family:var(--police-titre);font-size:1.375rem;font-weight:600}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{color:var(--doux);font-size:.875rem}
@media(max-width:600px){.essentiel,.photos{grid-template-columns:1fr}}
`;

const corpsColonne = () => `
${enteteSimple()}
<main id="contenu" class="colonne">
  <div class="accueil" id="accueil" data-accueil>
    <p class="lieu">${lieu}, ${logement.pays}</p>
    <h1>${logement.type} pour ${logement.capacite} personnes, avec cour et jardin</h1>
    <p class="tarif">${ligneTarif()}</p>
    <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
  </div>
  <figure class="une">${photo('sejour', pieces[0].alt, { prioritaire: true, sizes: '(max-width: 760px) 92vw, 720px' })}</figure>
  ${sections()}
</main>
${piedDePage()}`;

const commun = { anime: false, titre, description };

export default [
  {
    ...commun,
    id: 's1-essentiel',
    nom: 'Essentiel',
    resume: 'Blanc, une seule colonne, rien de superflu.',
    vignette: 'sejour',
    theme: '#ffffff',
    css: `:root{--fond:#fff;--surface:#fafaf9;--texte:#161616;--doux:#5b5b5b;--ligne:#e5e5e3;--accent:#161616;--accent-texte:#fff;--police-titre:'Geist',system-ui,sans-serif;--police-texte:'Geist',system-ui,sans-serif;--rayon:10px}${cssColonne}`,
    corps: corpsColonne,
  },
  {
    ...commun,
    id: 's2-annonce',
    nom: 'Annonce',
    resume: 'Comme une annonce de location : mosaïque de photos, détails à gauche, réservation à droite.',
    vignette: 'chambre',
    theme: '#ffffff',
    css: `:root{--fond:#fff;--surface:#fff;--texte:#1f2328;--doux:#59616b;--ligne:#e3e5e8;--accent:#3e4c5c;--accent-texte:#fff;--police-titre:'Hanken Grotesk',system-ui,sans-serif;--police-texte:'Hanken Grotesk',system-ui,sans-serif;--rayon:12px}
.tete{display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:1160px;margin:0 auto;padding:14px var(--gouttiere);border-bottom:1px solid var(--ligne)}
.tete-marque{font-size:1.375rem;font-weight:700;text-decoration:none;min-height:44px;display:flex;align-items:center}
.page{max-width:1160px;margin:0 auto;padding:0 var(--gouttiere) 64px}
.accueil{padding:28px 0 20px}
.accueil h1{font-size:clamp(1.8rem,3.6vw,2.4rem);font-weight:700;line-height:1.15}
.lieu{color:var(--doux);margin-top:6px}
.mosaique{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:220px 220px;gap:8px;border-radius:var(--rayon);overflow:hidden}
.mosaique figure:first-child{grid-row:1/3}
.mosaique img{width:100%;height:100%;object-fit:cover}
.mosaique figure:nth-child(n+6){display:none}
.deux{display:grid;grid-template-columns:1fr 380px;gap:56px;align-items:start;padding-top:32px}
.deux section{padding:32px 0;border-bottom:1px solid var(--ligne)}
.deux section:first-child{padding-top:0}
.deux h2{font-size:1.375rem;font-weight:700;margin-bottom:16px}
.resume-ligne{font-size:1.0625rem}
.essentiel{display:grid;grid-template-columns:1fr 1fr;gap:18px 24px}
.essentiel li{display:flex;gap:12px}
.essentiel .i{margin-top:3px}
.essentiel h3{font-size:1rem;font-weight:600}
.essentiel p{color:var(--doux);font-size:.9375rem}
.photos{display:grid;gap:24px}
.photo img{width:100%;border-radius:var(--rayon)}
.photo figcaption{margin-top:8px;color:var(--doux);font-size:.9375rem}
.photo figcaption strong{color:var(--texte)}
.conditions{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.condition h3{font-size:1rem;font-weight:700;margin-bottom:8px}
.condition ul{padding-left:1.2em;display:grid;gap:6px;color:var(--doux);font-size:.9375rem}
.cote{position:sticky;top:24px;border:1px solid var(--ligne);border-radius:16px;padding:24px;box-shadow:0 6px 24px -12px rgb(31 35 40/.25)}
.prix{font-size:1.5rem;font-weight:700}
.prix span{font-size:1rem;font-weight:400;color:var(--doux)}
.cote .tarif-points{display:grid;gap:6px;margin:12px 0 20px;font-size:.9375rem;color:var(--doux)}
.cote .tarif-points li{display:flex;gap:8px}
.cote .tarif-points .i{width:1em;height:1em;margin-top:4px}
.resa-titre{font-size:1.125rem;font-weight:700}
.btn-secondaire{color:var(--texte)}
.cote .btn-secondaire{width:100%;margin-top:12px}
.pied{max-width:1160px;margin:0 auto;padding:40px var(--gouttiere) 96px;border-top:1px solid var(--ligne);display:grid;grid-template-columns:1fr auto;gap:20px;align-items:end}
.pied-marque{font-size:1.25rem;font-weight:700}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{grid-column:1/-1;color:var(--doux);font-size:.875rem}
@media(max-width:900px){.deux{grid-template-columns:1fr}.cote{position:static}.mosaique{grid-template-columns:1fr 1fr;grid-template-rows:200px 140px 140px}.mosaique figure:first-child{grid-column:1/3;grid-row:auto}.mosaique figure:nth-child(n+6){display:none}.pied{grid-template-columns:1fr}}
@media(max-width:560px){.essentiel,.conditions{grid-template-columns:1fr}.mosaique{grid-template-rows:220px 120px}.mosaique figure:nth-child(n+4){display:none}}`,
    corps: () => `
<header class="tete"><a class="tete-marque" href="#accueil">${logement.marque}</a>${boutonReserver('tete-action')}</header>
<main id="contenu" class="page">
  <div class="accueil" id="accueil" data-accueil>
    <h1>${logement.type} avec cour et jardin, à ${logement.quartier}</h1>
    <p class="lieu">${lieu}, ${logement.pays} · ${logement.capacite} personnes au plus</p>
  </div>
  <div class="mosaique">${pieces.map((p, i) => `<figure>${photo(p.photo, p.alt, { prioritaire: i === 0, sizes: i === 0 ? '(max-width: 900px) 92vw, 560px' : '(max-width: 900px) 46vw, 280px' })}</figure>`).join('')}</div>
  <div class="deux">
    <div>
      <section aria-labelledby="t-resume"><h2 id="t-resume">Le logement</h2><p class="resume-ligne">Appartement loué meublé, avec ses équipements et accessoires. Cour et jardin à disposition, une place de stationnement dans la cour.</p></section>
      <section id="essentiel" aria-labelledby="t-essentiel"><h2 id="t-essentiel">L’essentiel</h2>${listeEssentiel()}</section>
      <section id="visite" aria-labelledby="t-visite"><h2 id="t-visite">Les pièces</h2><div class="photos">${photos('(max-width: 900px) 92vw, 680px')}</div></section>
      <section id="conditions" aria-labelledby="t-conditions"><h2 id="t-conditions">Conditions</h2>${listeConditions()}</section>
      <section id="questions" aria-labelledby="t-questions"><h2 id="t-questions">Questions</h2>${listeFaq()}</section>
    </div>
    <aside class="cote" id="reserver" aria-labelledby="t-reserver">
      <h2 id="t-reserver" class="prix">${prix} <span>par jour</span></h2>
      ${listeTarif()}
      ${reservation()}
      ${boutonQuestion()}
    </aside>
  </div>
</main>
${piedDePage()}`,
  },
  {
    ...commun,
    id: 's3-ardoise',
    nom: 'Ardoise',
    resume: 'Fond ardoise, comme le mur du séjour, titres en serif, une seule colonne.',
    vignette: 'salle-a-manger',
    theme: '#27313d',
    css: `:root{--fond:#27313d;--surface:#2f3a48;--texte:#eef0f2;--doux:#b7c0ca;--ligne:rgba(238,240,242,.16);--accent:#eef0f2;--accent-texte:#27313d;--erreur:#ffb4a8;--police-titre:'Newsreader',Georgia,serif;--police-texte:'Geist',system-ui,sans-serif;--rayon:6px}${cssColonne}
.accueil h1,section > h2,.prix,.resa-titre,.pied-marque,.tete-marque{font-weight:400}
.resa-champ input,.resa-champ select{background:var(--fond);color:var(--texte);color-scheme:dark}`,
    corps: corpsColonne,
  },
  {
    ...commun,
    id: 's4-lettre',
    nom: 'Lettre',
    resume: 'Papier et serif, comme un document imprimé. Sobre et lisible.',
    vignette: 'salle-de-bain',
    theme: '#faf7f1',
    css: `:root{--fond:#faf7f1;--surface:#fffdf9;--texte:#23201c;--doux:#5f584f;--ligne:#e2dacb;--accent:#6e4220;--accent-texte:#fffdf9;--police-titre:'Newsreader',Georgia,serif;--police-texte:'Newsreader',Georgia,serif;--rayon:2px;--rayon-bouton:4px}${cssColonne}
body{font-size:1.1875rem}
.accueil h1{font-weight:400;font-style:italic}
section > h2,.prix,.resa-titre,.pied-marque,.tete-marque{font-weight:500}
.btn{font-family:'Geist',system-ui,sans-serif;font-size:.9375rem}
.resa-champ,.resa-option,.resa-recap,.resa-note{font-family:'Geist',system-ui,sans-serif}`,
    corps: corpsColonne,
  },
  {
    ...commun,
    id: 's5-deux-colonnes',
    nom: 'Deux colonnes',
    resume: 'Les infos restent à gauche pendant que les photos et les détails défilent à droite.',
    vignette: 'cuisine',
    theme: '#f5f3ef',
    css: `:root{--fond:#f5f3ef;--surface:#fff;--texte:#1a1a1a;--doux:#5a5853;--ligne:#e1ddd5;--accent:#1a1a1a;--accent-texte:#fff;--police-titre:'Geist',system-ui,sans-serif;--police-texte:'Geist',system-ui,sans-serif;--rayon:8px}
.cadre{display:grid;grid-template-columns:minmax(320px,440px) 1fr;min-height:100vh}
.gauche{position:sticky;top:0;height:100vh;height:100svh;overflow:auto;display:flex;flex-direction:column;gap:24px;padding:28px clamp(20px,3vw,40px);background:var(--surface);border-right:1px solid var(--ligne)}
.marque{font-size:1.375rem;font-weight:600}
.gauche h1{font-size:clamp(1.9rem,2.6vw,2.4rem);font-weight:600;line-height:1.12}
.lieu{color:var(--doux);margin-top:8px}
.prix{font-size:1.5rem;font-weight:600}
.prix span{font-size:1rem;font-weight:400;color:var(--doux)}
.actions{display:grid;gap:10px}
.btn-secondaire{color:var(--texte)}
.gauche .essentiel{display:grid;gap:12px;font-size:.9375rem}
.gauche .essentiel li{display:flex;gap:10px}
.gauche .essentiel .i{margin-top:2px;color:var(--doux)}
.gauche .essentiel h3{font-size:.9375rem;font-weight:600}
.gauche .essentiel p{color:var(--doux)}
.droite{padding:28px clamp(20px,3vw,48px) 64px;display:grid;gap:56px;align-content:start;max-width:980px}
.photos{display:grid;gap:20px}
.photo img{width:100%;border-radius:var(--rayon)}
.photo figcaption{margin-top:8px;color:var(--doux);font-size:.9375rem}
.photo figcaption strong{color:var(--texte)}
.droite h2{font-size:1.5rem;font-weight:600;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid var(--ligne)}
.tarif-points{display:grid;gap:8px;margin-bottom:24px}
.tarif-points li{display:flex;gap:10px}
.tarif-points .i{margin-top:3px;color:var(--doux)}
.carte{background:var(--surface);border:1px solid var(--ligne);border-radius:var(--rayon);padding:24px;max-width:560px}
.resa-titre{font-size:1.125rem;font-weight:600}
.conditions{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.condition h3{font-size:1rem;font-weight:600;margin-bottom:8px}
.condition ul{padding-left:1.2em;display:grid;gap:6px;color:var(--doux);font-size:.9375rem}
.pied{padding:32px 0 64px;border-top:1px solid var(--ligne);display:grid;gap:16px}
.pied-marque{font-size:1.25rem;font-weight:600}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{color:var(--doux);font-size:.875rem}
@media(max-width:900px){.cadre{grid-template-columns:1fr}.gauche{position:static;height:auto;border-right:0;border-bottom:1px solid var(--ligne)}.conditions{grid-template-columns:1fr}}`,
    corps: () => `
<div class="cadre">
  <header class="gauche" id="accueil" data-accueil>
    <p class="marque">${logement.marque}</p>
    <div><h1>${logement.type} avec cour et jardin</h1><p class="lieu">${lieu}, ${logement.pays}</p></div>
    <p class="prix">${prix} <span>par jour, électricité selon compteur</span></p>
    <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    ${listeEssentiel()}
  </header>
  <main id="contenu" class="droite">
    <section id="visite" aria-labelledby="t-visite"><h2 id="t-visite">Les pièces</h2><div class="photos">${photos('(max-width: 900px) 92vw, 900px')}</div></section>
    <section id="reserver" aria-labelledby="t-reserver"><h2 id="t-reserver">Tarifs et réservation</h2>${listeTarif()}<div class="carte">${reservation()}</div></section>
    <section id="conditions" aria-labelledby="t-conditions"><h2 id="t-conditions">Conditions</h2>${listeConditions()}</section>
    <section id="questions" aria-labelledby="t-questions"><h2 id="t-questions">Questions</h2>${listeFaq()}</section>
    ${piedDePage()}
  </main>
</div>`,
  },
];
