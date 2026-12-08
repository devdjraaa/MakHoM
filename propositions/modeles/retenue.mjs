/*
 * Version retenue : l'en-tête et l'accueil de la proposition 01 « Visite » (photo plein écran,
 * le défilement traverse l'appartement pièce après pièce), puis la proposition 05 « Pagne ».
 * La visite est une grille simple, sans effet : les six photos entières, deux par ligne,
 * chacune s'ouvre en grand au clic (assets/zoom.js).
 * Sans animation : l'accueil montre le titre et la première photo entière.
 */
import { boutonQuestion, boutonReserver, entete, galerieJson, icone, ligneTarif, lienZoom, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

// Montant sans l'unité (« 30 000 »), quelle que soit l'espace placée avant « FCFA ».
const montant = prix.replace(/\s*FCFA$/, '');

// [x, y] : point vers lequel chaque photo de l'accueil zoome avant la suivante (en % de l'image).
// c : cadrage horizontal sur écran vertical, pour garder le sujet de la pièce.
const PASSAGES = { sejour: [70, 70, 66], salon: [52, 72, 55], repas: [14, 18, 58], cuisine: [82, 46, 22], chambre: [72, 30, 36], bain: [50, 55, 40] };

const plans = () => pieces
  .map((p, i) => {
    const [x, y, c] = PASSAGES[p.id];
    return `<li class="plan" style="--px:${x}%;--py:${y}%;--cx:${c}%">
      <figure>
        ${photo(p.photo, p.alt, { prioritaire: i === 0, impatient: i > 0 })}
        <figcaption class="plan-legende"><span class="plan-num">${String(i + 1).padStart(2, '0')}</span><span class="plan-nom">${p.nom}</span><span class="plan-texte">${p.texte}</span></figcaption>
      </figure>
    </li>`;
  })
  .join('');

const visite = () => pieces
  .map((p, i) => `<li>
      <figure>
        ${lienZoom(p.photo, p.alt, { classe: 'visite-lien', sizes: '(max-width: 560px) 92vw, (max-width: 1240px) 46vw, 584px' })}
        <figcaption><span class="visite-num">${String(i + 1).padStart(2, '0')}</span><span class="visite-nom">${p.nom}</span><span class="visite-texte">${p.texte}</span></figcaption>
      </figure>
    </li>`)
  .join('');

export default {
  id: 'retenue',
  nom: 'Version retenue',
  badge: 'Version retenue',
  resume: 'L’accueil de Visite, puis Pagne. La visite montre les six photos entières, deux par ligne, et chacune s’ouvre en grand au clic.',
  signature: 'Accueil plein écran, visite en grille simple, agrandissement au clic',
  vignette: 'sejour',
  anime: true,
  zoom: true,
  theme: '#0d0c0a',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Six places, une cour, un jardin : appartement meublé à Zopah, Abomey-Calavi. ${prix} par jour, électricité selon compteur.`,
  css: `
:root{--fond:#fbf3e7;--surface:#fffaf2;--texte:#1d130e;--doux:#6a594b;--ligne:#e6d5bf;--accent:#1d130e;--accent-texte:#fbf3e7;--orange:#e2561d;--orange-fonce:#b9421a;--ocre:#e9a633;--police-titre:'Archivo',system-ui,sans-serif;--police-texte:'Archivo',system-ui,sans-serif;--rayon:16px}
body{font-stretch:100%}
h1,h2,h3,.resa-titre{font-weight:850;font-stretch:125%;text-transform:uppercase;letter-spacing:-.015em}
main .btn{font-weight:700}
main .btn-secondaire{color:var(--texte);border-width:1.5px}

/* En-tête et accueil : ceux de la proposition 01 « Visite », sombres, en Instrument Serif et Geist */
.tete,.scene{--fond:#0d0c0a;--surface:#171512;--texte:#f1ece3;--doux:#aaa398;--ligne:rgba(241,236,227,.14);--accent:#efe6d4;--accent-texte:#0d0c0a;--laiton:#cfae76;--police-titre:'Instrument Serif',Georgia,serif;--police-texte:'Geist',system-ui,sans-serif;color:var(--texte);font-family:var(--police-texte)}
.tete{position:fixed;inset:0 0 auto;z-index:30;display:flex;align-items:center;gap:32px;padding:14px var(--gouttiere);background:rgb(13 12 10/.92);border-bottom:1px solid var(--ligne);transition:background-color .3s ease,border-color .3s ease}
/* Sur la photo : un simple dégradé, sans flou (son bord marquait la photo).
   « border-box » : sinon le dégradé se répète dans la bordure du bas et y trace un trait sombre. */
.anim .tete:not(.est-plein){background:linear-gradient(rgb(13 12 10/.7),rgb(13 12 10/0)) border-box;border-bottom-color:transparent}
@supports(backdrop-filter:blur(1px)){.tete{background:rgb(13 12 10/.8);backdrop-filter:blur(14px)}}
.anim .tete:not(.est-plein){backdrop-filter:none}
.tete-marque{font-family:var(--police-titre);font-size:1.75rem;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:28px;font-size:.9375rem}
.tete-nav a{color:rgb(241 236 227/.72);text-decoration:none;padding:12px 0;transition:color .2s}
.tete-nav a:hover{color:var(--texte)}
.tete .btn,.scene .btn{font-weight:600}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

.scene{background:var(--fond)}
.scene h1{font-family:var(--police-titre);font-weight:400;font-stretch:100%;text-transform:none;letter-spacing:-.01em}
.scene h1 em{color:var(--laiton)}
.surtitre{font-size:.8125rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--laiton)}
.scene .btn-secondaire{color:var(--texte);border-width:1px;border-color:rgba(241,236,227,.4)}
.tarif{font-size:1.0625rem;color:rgb(241 236 227/.88)}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.scene-titre .actions{margin-top:30px}

/* Accueil sans animation : le titre, puis la première photo entière (la visite plus bas les montre toutes) */
.scene-cadre{display:flex;flex-direction:column}
.scene-titre{order:-1;padding:clamp(120px,18vh,180px) var(--gouttiere) 56px;max-width:1180px}
.scene-titre h1{font-size:clamp(3.1rem,8.4vw,8rem);line-height:.93;margin:20px 0 28px}
.plans{list-style:none;margin:0;padding:0 var(--gouttiere) clamp(56px,9vh,96px)}
.plan img{width:100%;height:auto;border-radius:6px}
html:not(.anim) .plan:not(:first-child),html:not(.anim) .plan-legende{display:none}
.plan-legende{display:grid;gap:6px;max-width:560px}
.plan-num{font-family:var(--police-titre);font-style:italic;color:var(--laiton);font-size:1.375rem;line-height:1}
.plan-nom{font-family:var(--police-titre);font-size:clamp(2.2rem,4.4vw,3.4rem);line-height:1}
.plan-texte{color:rgb(241 236 227/.82);font-size:1rem;max-width:44ch}
.scene-voile,.scene-indice,.scene-rail{display:none}

/* Accueil animé : une scène plein écran, figée pendant le défilement, qui traverse les pièces */
.anim .scene-cadre{display:block;position:relative;height:100vh;height:100svh;overflow:hidden;background:#000}
.anim .plans{position:absolute;inset:0;display:block;padding:0}
.anim .plan,.anim .plan figure{position:absolute;inset:0}
.anim .plan:not(:first-child){opacity:0;visibility:hidden}
.anim .plan img{position:absolute;inset:0;width:100%;height:100%;border-radius:0;object-fit:cover;transform-origin:var(--px) var(--py);will-change:transform}
.anim .plan figure::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgb(13 12 10/.5) 0%,rgb(13 12 10/0) 24%,rgb(13 12 10/0) 46%,rgb(13 12 10/.82) 100%)}
.anim .plan-legende{position:absolute;z-index:2;left:var(--gouttiere);right:var(--gouttiere);bottom:clamp(68px,10vh,104px);margin:0;opacity:0;text-shadow:0 1px 18px rgb(0 0 0/.45)}
.anim .scene-voile{display:block;position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(90deg,rgb(13 12 10/.78) 0%,rgb(13 12 10/.5) 38%,rgb(13 12 10/0) 68%),linear-gradient(0deg,rgb(13 12 10/.6) 0%,rgb(13 12 10/0) 45%)}
.anim .scene-titre{position:absolute;z-index:3;left:0;bottom:0;padding:0 var(--gouttiere) clamp(56px,10vh,104px)}
.anim .scene-indice{position:absolute;z-index:3;right:var(--gouttiere);bottom:clamp(44px,9vh,100px);display:flex;align-items:center;gap:10px;font-size:.8125rem;letter-spacing:.16em;text-transform:uppercase;color:rgb(241 236 227/.75)}
.anim .scene-rail{position:absolute;z-index:3;right:var(--gouttiere);top:50%;transform:translateY(-50%);display:grid;gap:14px;list-style:none;margin:0;padding:18px 0 18px 28px;font-size:.8125rem;letter-spacing:.06em;color:rgb(241 236 227/.78);text-shadow:0 1px 10px rgb(0 0 0/.7);background:radial-gradient(closest-side,rgb(13 12 10/.42),rgb(13 12 10/0))}
.scene-rail li{display:flex;align-items:center;justify-content:flex-end;gap:12px;transition:color .35s ease}
.scene-rail li::after{content:'';width:16px;height:1px;background:currentColor;transition:width .35s ease,background-color .35s ease}
.scene-rail li.actif{color:var(--texte)}
.scene-rail li.actif::after{width:40px;background:var(--laiton)}
@media(max-width:760px){.anim .scene-rail,.anim .scene-indice{display:none}}
@media(max-aspect-ratio:1/1){.anim .plan img{object-position:var(--cx) 50%;transform-origin:50% 58%}}

.chiffres{background:var(--orange);color:var(--texte)}
.chiffres ul{max-width:var(--max);margin:0 auto;padding:clamp(48px,8vh,88px) var(--gouttiere);display:grid;grid-template-columns:repeat(4,1fr);gap:32px}
.chiffres strong{display:block;font-weight:900;font-stretch:125%;font-size:clamp(3rem,6vw,5.4rem);line-height:.9;letter-spacing:-.03em}
.chiffres span{display:block;margin-top:10px;font-weight:600;max-width:18ch}
@media(max-width:860px){.chiffres ul{grid-template-columns:1fr 1fr}}

.zone{max-width:var(--max);margin:0 auto;padding:clamp(88px,14vh,152px) var(--gouttiere)}
.zone-tete{display:grid;gap:14px;margin-bottom:clamp(40px,6vh,64px);max-width:880px}
.zone-tete h2{font-size:clamp(1.9rem,6.4vw,5.6rem);line-height:.9}
@media(max-width:600px){h2{font-size:8.6vw}}
.zone-tete p{font-size:1.25rem;color:var(--doux);max-width:48ch}

.sombre{--fond:#1d130e;--texte:#fbf3e7;--doux:#cbb9a6;--ligne:rgba(251,243,231,.16);--accent:#e9a633;--accent-texte:#1d130e;background:var(--fond);color:var(--texte)}
.sombre .zone-tete h2 span{color:var(--ocre)}

/* La visite : les photos entières, deux par ligne, sans effet */
.aide-tactile{display:none}
@media(hover:none) and (pointer:coarse){.aide-souris{display:none}.aide-tactile{display:inline}}
.visite-grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px 24px}
.visite-lien{border-radius:12px;overflow:hidden}
.visite-lien img{width:100%;height:auto}
.visite-lien .loupe{transition:none}
.visite-lien:hover .loupe{transform:none}
.visite-grille figcaption{display:grid;gap:4px;margin-top:14px}
.visite-num{font-weight:900;font-stretch:125%;color:var(--orange-fonce);line-height:1}
.visite-nom{font-weight:850;font-stretch:125%;text-transform:uppercase;font-size:clamp(1.25rem,2vw,1.75rem);line-height:1;letter-spacing:-.015em}
.visite-texte{color:var(--doux);font-size:.9375rem;max-width:52ch}
@media(max-width:560px){.visite-grille{grid-template-columns:minmax(0,1fr);gap:40px}}

.essentiel{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.essentiel li{display:flex;gap:16px;padding:24px;border:1.5px solid var(--texte);border-radius:22px;background:var(--surface)}
.essentiel .i{width:28px;height:28px;color:var(--orange-fonce)}
.essentiel h3{font-size:1.0625rem;font-weight:800;font-stretch:100%;text-transform:none;letter-spacing:0;margin-bottom:4px}
.essentiel p{color:var(--doux);font-size:.9375rem}
@media(max-width:960px){.essentiel{grid-template-columns:1fr 1fr}}
@media(max-width:580px){.essentiel{grid-template-columns:1fr}}

.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,7vw,112px);align-items:start}
.tarifs > *{min-width:0}
.prix{font-weight:900;font-stretch:125%;font-size:clamp(3.2rem,7.4vw,6.6rem);line-height:.86;letter-spacing:-.03em;margin:12px 0}
.prix small{display:block;font-size:.3em;letter-spacing:0;margin-top:10px}
.tarif-points{display:grid;gap:12px;margin-top:32px}
.tarif-points li{display:flex;gap:12px}
.tarif-points .i{color:var(--ocre);margin-top:4px}
.carte{--fond:#fffaf2;--texte:#1d130e;--doux:#6a594b;--ligne:#e6d5bf;--accent:#1d130e;--accent-texte:#fbf3e7;background:var(--fond);color:var(--texte);border-radius:28px;padding:clamp(24px,3vw,40px)}
.resa-titre{font-size:1.75rem;line-height:1}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.condition{padding:24px;border-radius:22px;background:var(--surface);border:1.5px solid var(--texte)}
.condition h3{font-size:1.25rem;line-height:1;margin-bottom:14px}
.condition ul{display:grid;gap:10px;padding:0;color:var(--doux);font-size:.9375rem}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-liste summary{font-weight:700}
.final{background:var(--ocre);color:#1d130e;text-align:center}
.final .zone-tete{margin-inline:auto;justify-items:center}
.final .actions{justify-content:center}
.final .btn-secondaire{color:#1d130e}
.pied{max-width:var(--max);margin:0 auto;padding:56px var(--gouttiere) 96px;display:grid;grid-template-columns:1fr auto;gap:28px;align-items:end}
.pied-marque{font-weight:900;font-stretch:125%;text-transform:uppercase;font-size:clamp(3rem,12vw,9rem);line-height:.85;letter-spacing:-.03em;margin-bottom:16px}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{grid-column:1/-1;color:var(--doux);font-size:.875rem}
@media(max-width:760px){.pied{grid-template-columns:1fr}}
`,
  corps: () => `
${entete()}
<main id="contenu">
  <section class="scene" id="accueil" aria-label="Accueil" data-accueil>
    <div class="scene-cadre">
      <ol class="plans" role="list">${plans()}</ol>
      <div class="scene-voile" aria-hidden="true"></div>
      <div class="scene-titre" data-a>
        <p class="surtitre">${logement.quartier} · ${logement.ville}</p>
        <h1>Un appartement meublé, <em>ouvert sur la lumière.</em></h1>
        <p class="tarif">${ligneTarif()}</p>
        <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
      </div>
      <p class="scene-indice" aria-hidden="true">${icone('bas')}Défilez pour visiter</p>
      <ol class="scene-rail" aria-hidden="true">${pieces.map((p) => `<li>${p.court}</li>`).join('')}</ol>
    </div>
  </section>

  <section class="chiffres" aria-label="En bref">
    <ul role="list">
      <li data-reveal><strong>${montant}</strong><span>FCFA par jour</span></li>
      <li data-reveal><strong>${logement.capacite}</strong><span>personnes au plus</span></li>
      <li data-reveal><strong>${logement.vehicules}</strong><span>véhicule dans la cour</span></li>
      <li data-reveal><strong>${logement.annulationJours}&nbsp;j</strong><span>pour annuler gratuitement avant l’arrivée</span></li>
    </ul>
  </section>

  <section class="zone" id="visite" aria-labelledby="t-visite">
    <div class="zone-tete">
      <h2 id="t-visite">La visite</h2>
      <p><span class="aide-souris">Cliquez sur une photo pour l’agrandir.</span><span class="aide-tactile">Touchez une photo pour l’agrandir.</span></p>
    </div>
    <ol class="visite-grille" role="list">${visite()}</ol>
  </section>

  <section class="zone" id="essentiel" aria-labelledby="t-essentiel">
    <div class="zone-tete" data-reveal><h2 id="t-essentiel">L’essentiel</h2><p>Ce qui est compris, et ce qui est en option.</p></div>
    <div data-reveal>${listeEssentiel()}</div>
  </section>

  <section class="sombre" id="reserver" aria-labelledby="t-reserver">
    <div class="zone">
      <div class="tarifs">
        <div data-reveal>
          <div class="zone-tete"><h2 id="t-reserver">Tarifs <span>et réservation</span></h2></div>
          <p class="prix">${montant}<small>FCFA par jour, ${logement.capacite} personnes au plus</small></p>
          ${listeTarif()}
        </div>
        <div class="carte" data-reveal>${reservation()}</div>
      </div>
    </div>
  </section>

  <section class="zone" id="conditions" aria-labelledby="t-conditions">
    <div class="zone-tete" data-reveal><h2 id="t-conditions">Conditions</h2><p>Les règles du contrat, dites simplement.</p></div>
    <div data-reveal>${listeConditions()}</div>
  </section>

  <section class="zone" id="questions" aria-labelledby="t-questions">
    <div class="zone-tete" data-reveal><h2 id="t-questions">Questions</h2></div>
    <div data-reveal>${listeFaq()}</div>
  </section>

  <section class="final" aria-labelledby="t-final">
    <div class="zone"><div class="zone-tete" data-reveal><h2 id="t-final">Vos dates, en un message.</h2><p style="color:#3d2c20">${lieu} · ${prix} par jour</p><div class="actions">${boutonReserver()}${boutonQuestion()}</div></div></div>
  </section>
</main>
${piedDePage()}
${galerieJson()}
`,
  script: `
/* Accueil : la scène reste figée, chaque photo zoome vers un passage puis la pièce suivante apparaît. */
var plans=gsap.utils.toArray('.plan'),images=plans.map(function(p){return p.querySelector('img')}),legendes=plans.map(function(p){return p.querySelector('.plan-legende')}),rail=gsap.utils.toArray('.scene-rail li');
var n=plans.length,PAS=1.2;
function portrait(){return window.innerWidth<window.innerHeight}
gsap.set(legendes,{y:24});
var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.scene-cadre',start:'top top',end:function(){return '+='+window.innerHeight*(n+0.6)},pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true,
  onUpdate:function(){var k=Math.max(0,Math.min(n-1,Math.floor((tl.time()-1.6)/PAS)+1));rail.forEach(function(r,i){r.classList.toggle('actif',i===k)})}}});
tl.to('.scene-titre',{autoAlpha:0,y:-48,duration:.6},0)
  .to('.scene-voile',{autoAlpha:.35,duration:.6},0)
  .to('.scene-indice',{autoAlpha:0,duration:.25},0)
  .fromTo(images[0],{scale:1.08},{scale:1,duration:.8},0)
  .to(legendes[0],{autoAlpha:1,y:0,duration:.35},.45);
for(var i=0;i<n-1;i++){var t=1+i*PAS;
  tl.to(images[i],{scale:function(){return portrait()?1.32:1.85},duration:1},t-.2)
    .to(legendes[i],{autoAlpha:0,y:-16,duration:.25},t-.2)
    .to(plans[i+1],{autoAlpha:1,duration:.45},t+.35)
    .fromTo(images[i+1],{scale:function(){return portrait()?1.14:1.3}},{scale:1,duration:.95},t+.35)
    .to(legendes[i+1],{autoAlpha:1,y:0,duration:.35},t+.8);}
tl.to({},{duration:.5});
if(rail[0])rail[0].classList.add('actif');
// L'en-tête devient plein une fois l'accueil passé.
ScrollTrigger.create({trigger:'.chiffres',start:'top 80px',end:'max',toggleClass:{targets:'.tete',className:'est-plein'}});
gsap.from('.scene-titre > *',{autoAlpha:0,y:32,duration:1.1,ease:'power3.out',stagger:.09,delay:.1});
MakHomReveler('[data-reveal]');
`,
};
