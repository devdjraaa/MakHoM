/*
 * 04 « Carnet » : un magazine de voyage.
 * Le texte d'ouverture s'éclaire mot à mot au défilement ; les photos, légendées comme des figures,
 * glissent à des vitesses différentes. Les tarifs sont un tableau, la réservation un bulletin.
 */
import { boutonQuestion, boutonReserver, fcfa, listeConditions, listeEssentiel, listeFaq, logement, photo, pieces, prix, reservation, lieu, notePrivee } from '../partiels.mjs';

const P = Object.fromEntries(pieces.map((p) => [p.id, p]));
const figure = (p, num, classe, vitesse, sizes) =>
  `<figure class="fig ${classe}"><div class="fig-cadre">${photo(p.photo, p.alt, { sizes, attrs: `data-vitesse="${vitesse}"` })}</div><figcaption><span class="mono">Fig. ${num}</span> ${p.nom}. ${p.texte}</figcaption></figure>`;

const lignesTarif = [
  ['Location', `${prix} par jour`],
  ['Wi-Fi, en option', `${fcfa(logement.wifiSemaine)} par semaine`],
  ['Ménage de sortie, en option', fcfa(logement.menage)],
  ['Électricité', 'Selon le relevé du compteur'],
  ['Acompte', 'Un tiers de la location, à la réservation'],
  ['Solde', 'Au plus tard à la remise des clés'],
  ['Annulation', `Gratuite jusqu’à ${logement.annulationJours} jours avant l’arrivée`],
];

export default {
  id: '04-carnet',
  nom: 'Carnet',
  resume: 'Un magazine de voyage : texte qui s’éclaire mot à mot, photos légendées en parallaxe, bulletin de réservation.',
  signature: 'Texte éclairé mot à mot, parallaxe éditoriale',
  vignette: 'salle-a-manger',
  anime: true,
  theme: '#f1ebdf',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Carnet de séjour : un appartement meublé à Zopah, Abomey-Calavi, pour ${logement.capacite} personnes au plus. ${prix} par jour.`,
  css: `
:root{--fond:#f1ebdf;--surface:#f8f3ea;--texte:#1e1a16;--doux:#62594f;--ligne:#d4c9b7;--accent:#a8361f;--accent-texte:#fbf6ee;--police-titre:'Libre Caslon Display',Georgia,serif;--police-texte:'Newsreader',Georgia,serif;--mono:'IBM Plex Mono',ui-monospace,monospace;--rayon:2px;--rayon-bouton:2px}
body{font-size:1.1875rem;line-height:1.55}
.mono{font-family:var(--mono);font-size:.8125rem;letter-spacing:.02em;text-transform:uppercase}
h1,h2,h3,.resa-titre{font-family:var(--police-titre);font-weight:400}
h1 em,h2 em{font-style:italic;color:var(--accent)}
.btn{font-family:var(--mono);font-size:.875rem;font-weight:500;text-transform:uppercase;letter-spacing:.04em}
.btn-secondaire{color:var(--texte)}
.tete{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:28px;padding:10px var(--gouttiere);background:rgb(241 235 223/.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--texte)}
.tete-marque{font-family:var(--police-titre);font-size:1.75rem;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:24px;font-family:var(--mono);font-size:.8125rem;text-transform:uppercase}
.tete-nav a{text-decoration:none;padding:12px 0}
.tete-nav a:hover{color:var(--accent)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 .9em;font-size:.8125rem}}
.page{max-width:1320px;margin:0 auto;padding:0 var(--gouttiere)}
.couv-meta{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid var(--ligne);color:var(--doux)}
.couv-grille{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;padding:clamp(40px,7vh,80px) 0 clamp(56px,9vh,104px);align-items:end}
.couv-texte{grid-column:1/8}
.couv h1{font-size:clamp(3.1rem,7.6vw,7.2rem);line-height:.95;letter-spacing:-.01em}
.chapo{font-size:clamp(1.25rem,1.8vw,1.5rem);line-height:1.45;max-width:34ch;margin:28px 0 18px}
.tarif{color:var(--doux)}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.couv-photo{grid-column:8/13}
.fig-cadre{overflow:hidden;background:var(--surface)}
.fig-cadre img{width:100%;height:116%;object-fit:cover;position:relative;top:-8%}
.couv-photo .fig-cadre{aspect-ratio:4/5}
.fig figcaption{margin-top:12px;font-size:1rem;line-height:1.45;color:var(--doux);max-width:44ch}
.fig figcaption .mono{color:var(--accent);margin-right:6px}
@media(max-width:860px){.couv-texte,.couv-photo{grid-column:1/-1}.couv-photo .fig-cadre{aspect-ratio:4/3}}
.edito{padding:clamp(88px,15vh,168px) 0;border-top:1px solid var(--ligne)}
.edito-texte{font-family:var(--police-titre);font-size:clamp(2rem,4.4vw,3.9rem);line-height:1.12;max-width:22em}
.edito-texte::first-letter{color:var(--accent)}
.chapitre{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;margin-bottom:clamp(72px,12vh,136px);align-items:start}
.c-a{grid-column:1/9}.c-a .fig-cadre{aspect-ratio:3/2}
.c-b{grid-column:9/13;margin-top:28vh}.c-b .fig-cadre{aspect-ratio:3/4}
.c-c{grid-column:3/13}.c-c .fig-cadre{aspect-ratio:16/8}
.c-d{grid-column:1/6;margin-top:16vh}.c-d .fig-cadre{aspect-ratio:4/5}
.c-e{grid-column:7/13}.c-e .fig-cadre{aspect-ratio:4/3}
@media(max-width:860px){.c-a,.c-b,.c-c,.c-d,.c-e{grid-column:1/-1;margin-top:0}}
.titre-section{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:14px 0;margin-bottom:clamp(32px,6vh,64px);border-top:1px solid var(--texte)}
.titre-section h2{font-size:clamp(2.4rem,5vw,4.4rem);line-height:1}
.titre-section .mono{color:var(--doux)}
.citation{margin:0;padding:clamp(72px,12vh,128px) 0;text-align:center;border-top:1px solid var(--ligne);border-bottom:1px solid var(--ligne)}
.citation p{font-family:var(--police-titre);font-style:italic;font-size:clamp(2rem,4.6vw,4rem);line-height:1.1;max-width:20em;margin:0 auto}
.citation cite{display:block;margin-top:24px;font-style:normal;color:var(--doux)}
.bloc{padding:clamp(88px,14vh,152px) 0 0}
.essentiel{display:grid;grid-template-columns:1fr 1fr;gap:0 48px;counter-reset:n}
.essentiel li{display:flex;gap:16px;padding:22px 0;border-bottom:1px solid var(--ligne)}
.essentiel .i{width:24px;height:24px;color:var(--accent);margin-top:4px}
.essentiel h3{font-family:var(--police-texte);font-size:1.25rem;font-weight:500;margin-bottom:2px}
.essentiel p{color:var(--doux);font-size:1.0625rem}
@media(max-width:700px){.essentiel{grid-template-columns:1fr}}
.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,6vw,96px);align-items:start}
.tableau{width:100%;border-collapse:collapse;font-size:1.125rem}
.tableau th,.tableau td{text-align:left;padding:16px 0;border-bottom:1px solid var(--ligne);vertical-align:top}
.tableau th{font-weight:400;color:var(--doux);width:42%;padding-right:16px}
.tableau tr:first-child td{font-family:var(--police-titre);font-size:2rem;line-height:1.1}
.bulletin{border:1.5px dashed var(--texte);padding:clamp(24px,3vw,40px);background:var(--surface)}
.bulletin .resa-titre{font-size:2rem;line-height:1}
.resa-champ{font-family:var(--mono);font-size:.8125rem;text-transform:uppercase}
.resa-champ input,.resa-champ select{border-radius:2px;border-color:var(--texte);font-family:var(--police-texte);font-size:1.0625rem;text-transform:none}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:32px}
.condition h3{font-size:1.75rem;line-height:1.05;margin-bottom:14px}
.condition ul{display:grid;gap:10px;padding:0;color:var(--doux);font-size:1.0625rem}
.condition li{padding-top:10px;border-top:1px solid var(--ligne)}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-liste summary{font-size:1.25rem}
.colophon{margin-top:clamp(96px,15vh,160px);padding:40px 0 96px;border-top:1px solid var(--texte);display:grid;grid-template-columns:1fr auto;gap:28px;align-items:end}
.colophon-marque{font-family:var(--police-titre);font-size:3rem;line-height:1}
.colophon p:not(.colophon-marque){color:var(--doux)}
.colophon .actions{margin:0}
@media(max-width:760px){.colophon{grid-template-columns:1fr}}
`,
  corps: () => `
<header class="tete">
  <a class="tete-marque" href="#accueil">${logement.marque}</a>
  <nav class="tete-nav" aria-label="Sections de la page"><a href="#visite">Visite</a><a href="#essentiel">L’essentiel</a><a href="#reserver">Tarifs</a><a href="#conditions">Conditions</a><a href="#questions">Questions</a></nav>
  ${boutonReserver('tete-action')}
</header>
<main id="contenu" class="page">
  <section class="couv" id="accueil" aria-label="Accueil" data-accueil>
    <div class="couv-meta mono"><span>Carnet de séjour</span><span>N° 01</span><span>${lieu}</span></div>
    <div class="couv-grille">
      <div class="couv-texte" data-reveal>
        <h1>Six places à table, <em>une cour, un jardin.</em></h1>
        <p class="chapo">Un appartement meublé à ${logement.quartier}, pour ${logement.capacite} personnes au plus, avec une place pour la voiture dans la cour.</p>
        <p class="tarif mono">${prix} par jour — électricité selon compteur</p>
        <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
      </div>
      <figure class="fig couv-photo"><div class="fig-cadre">${photo('salle-a-manger', P.repas.alt, { prioritaire: true, sizes: '(max-width: 860px) 92vw, 40vw', attrs: 'data-vitesse="0.5"' })}</div><figcaption><span class="mono">Fig. 1</span> ${P.repas.nom}. ${P.repas.texte}</figcaption></figure>
    </div>
  </section>

  <section class="edito" aria-label="Présentation">
    <p class="edito-texte" data-mots>Ici, le séjour s’ouvre sur la verdure par deux grandes fenêtres. Le salon en rotin porte des coussins en pagne. La cuisine passe les plats par une ouverture dans le mur, et la chambre ouvre sur sa salle d’eau.</p>
  </section>

  <section id="visite" aria-labelledby="t-visite">
    <div class="titre-section"><h2 id="t-visite">La visite</h2><span class="mono">Fig. 2 à 6</span></div>
    <div class="chapitre">${figure(P.sejour, 2, 'c-a', 0.6, '(max-width: 860px) 92vw, 62vw')}${figure(P.salon, 3, 'c-b', 1.4, '(max-width: 860px) 92vw, 30vw')}</div>
    <div class="chapitre">${figure(P.cuisine, 4, 'c-c', 0.8, '(max-width: 860px) 92vw, 78vw')}</div>
    <div class="chapitre">${figure(P.chambre, 5, 'c-d', 1.3, '(max-width: 860px) 92vw, 38vw')}${figure(P.bain, 6, 'c-e', 0.6, '(max-width: 860px) 92vw, 46vw')}</div>
  </section>

  <blockquote class="citation" data-reveal><p>« L’annulation est gratuite jusqu’à sept jours avant la date prévue d’arrivée. »</p><cite class="mono">Conditions de location, article 5</cite></blockquote>

  <section class="bloc" id="essentiel" aria-labelledby="t-essentiel">
    <div class="titre-section"><h2 id="t-essentiel">Ce que comprend le séjour</h2><span class="mono">Six points</span></div>
    <div data-reveal>${listeEssentiel()}</div>
  </section>

  <section class="bloc" id="reserver" aria-labelledby="t-reserver">
    <div class="titre-section"><h2 id="t-reserver">Les tarifs</h2><span class="mono">En francs CFA</span></div>
    <div class="tarifs">
      <table class="tableau" data-reveal><caption class="visuellement-cache">Tarifs et modalités de paiement</caption><tbody>${lignesTarif.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
      <div class="bulletin" data-reveal>${reservation({ titre: 'Bulletin de réservation' })}</div>
    </div>
  </section>

  <section class="bloc" id="conditions" aria-labelledby="t-conditions">
    <div class="titre-section"><h2 id="t-conditions">Conditions de location</h2><span class="mono">Extraits du contrat</span></div>
    <div data-reveal>${listeConditions()}</div>
  </section>

  <section class="bloc" id="questions" aria-labelledby="t-questions">
    <div class="titre-section"><h2 id="t-questions">Questions et réponses</h2><span class="mono">Avant de réserver</span></div>
    <div data-reveal>${listeFaq()}</div>
  </section>

  <footer class="colophon">
    <div><p class="colophon-marque">${logement.marque}</p><p>Carnet de séjour N° 01 · ${logement.type}, ${lieu}, ${logement.pays}.</p><p>${notePrivee}</p></div>
    <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
  </footer>
</main>
`,
  script: `
var p=document.querySelector('[data-mots]');
if(p){var mots=p.textContent.trim().split(/\\s+/);p.innerHTML=mots.map(function(m){return '<span class="mot">'+m+'</span>'}).join(' ');
  gsap.fromTo(p.querySelectorAll('.mot'),{opacity:.14},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 42%',scrub:true}});}
gsap.utils.toArray('[data-vitesse]').forEach(function(img){var v=parseFloat(img.getAttribute('data-vitesse'))||1;
  gsap.fromTo(img,{yPercent:-4.5*v},{yPercent:4.5*v,ease:'none',scrollTrigger:{trigger:img.parentNode,start:'top bottom',end:'bottom top',scrub:true}});});
gsap.utils.toArray('.fig').forEach(function(f){gsap.from(f.querySelector('.fig-cadre'),{clipPath:'inset(12% 0% 12% 0%)',duration:1.3,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 85%',once:true}});});
MakHomReveler('[data-reveal]');
`,
};
