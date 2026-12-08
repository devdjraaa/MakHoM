/*
 * 01 « Visite » : le défilement fait traverser l'appartement.
 * Chaque photo zoome vers un passage réel (le coin rotin, le passe-plat, une porte), puis la pièce suivante apparaît.
 * Sans animation : un titre, puis les six photos l'une sous l'autre avec leur légende.
 */
import { boutonQuestion, boutonReserver, entete, ligneTarif, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, icone, lieu } from '../partiels.mjs';

// [x, y] : point vers lequel chaque photo zoome avant la suivante (en % de l'image).
// c : cadrage horizontal sur écran vertical, pour garder le sujet de la pièce (fauteuils, table, plan de travail, lit...).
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

export default {
  id: '01-visite',
  nom: 'Visite',
  resume: 'Le défilement traverse l’appartement : chaque photo zoome vers un passage et ouvre sur la pièce suivante.',
  signature: 'Zoom de pièce en pièce, piloté par le défilement',
  vignette: 'sejour',
  anime: true,
  theme: '#0d0c0a',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Visitez l’appartement meublé de Zopah, Abomey-Calavi : jusqu’à ${logement.capacite} personnes, cour, jardin, stationnement. ${prix} par jour.`,
  css: `
:root{--fond:#0d0c0a;--surface:#171512;--texte:#f1ece3;--doux:#aaa398;--ligne:rgba(241,236,227,.14);--accent:#efe6d4;--accent-texte:#0d0c0a;--laiton:#cfae76;--erreur:#ff8a7a;--police-titre:'Instrument Serif',Georgia,serif;--police-texte:'Geist',system-ui,sans-serif;--rayon:14px}
body{background:var(--fond)}
h1,h2,.resa-titre{font-family:var(--police-titre);font-weight:400;letter-spacing:-.01em}
h1 em,h2 em{color:var(--laiton)}
.surtitre{font-size:.8125rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--laiton)}
.btn-secondaire{color:var(--texte);border-color:rgba(241,236,227,.4)}
.tete{position:fixed;inset:0 0 auto;z-index:30;display:flex;align-items:center;gap:32px;padding:14px var(--gouttiere);background:rgb(13 12 10/.92);border-bottom:1px solid var(--ligne);transition:background-color .3s ease,border-color .3s ease}
.anim .tete:not(.est-plein){background:linear-gradient(rgb(13 12 10/.7),rgb(13 12 10/0));border-bottom-color:transparent}
@supports(backdrop-filter:blur(1px)){.tete{background:rgb(13 12 10/.8);backdrop-filter:blur(14px)}}
.tete-marque{font-family:var(--police-titre);font-size:1.75rem;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:28px;font-size:.9375rem}
.tete-nav a{color:rgb(241 236 227/.72);text-decoration:none;padding:12px 0;transition:color .2s}
.tete-nav a:hover{color:var(--texte)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

/* La visite, sans animation : titre puis photos (le titre suit les photos dans le code, pour la scène animée) */
.scene-cadre{display:flex;flex-direction:column}
.scene-titre{order:-1}
.scene-titre{padding:clamp(120px,18vh,180px) var(--gouttiere) 56px;max-width:1180px}
.scene-titre h1{font-size:clamp(3.1rem,8.4vw,8rem);line-height:.93;margin:20px 0 28px}
.tarif{font-size:1.0625rem;color:rgb(241 236 227/.88)}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.plans{list-style:none;display:grid;gap:64px;padding:0 var(--gouttiere) 96px;margin:0}
.plan img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:6px}
.plan-legende{display:grid;gap:6px;margin-top:18px;max-width:560px}
.plan-num{font-family:var(--police-titre);font-style:italic;color:var(--laiton);font-size:1.375rem;line-height:1}
.plan-nom{font-family:var(--police-titre);font-size:clamp(2.2rem,4.4vw,3.4rem);line-height:1}
.plan-texte{color:rgb(241 236 227/.82);font-size:1rem;max-width:44ch}
.scene-indice,.scene-rail{display:none}

/* La visite animée : une scène plein écran, figée pendant le défilement */
.anim .scene-cadre{display:block;position:relative;height:100vh;height:100svh;overflow:hidden;background:#000}
.anim .plans{position:absolute;inset:0;display:block;padding:0}
.anim .plan,.anim .plan figure{position:absolute;inset:0}
.anim .plan:not(:first-child){opacity:0;visibility:hidden}
.anim .plan img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;object-fit:cover;transform-origin:var(--px) var(--py);will-change:transform}
.anim .plan figure::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgb(13 12 10/.5) 0%,rgb(13 12 10/0) 24%,rgb(13 12 10/0) 46%,rgb(13 12 10/.82) 100%)}
.anim .plan-legende{position:absolute;z-index:2;left:var(--gouttiere);right:var(--gouttiere);bottom:clamp(68px,10vh,104px);margin:0;opacity:0;text-shadow:0 1px 18px rgb(0 0 0/.45)}
.scene-voile{display:none}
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

/* Sections */
.bloc{max-width:var(--max);margin:0 auto;padding:clamp(96px,15vh,168px) var(--gouttiere)}
.bloc-tete{display:grid;gap:18px;margin-bottom:clamp(40px,6vh,64px);max-width:780px}
.bloc-tete h2{font-size:clamp(2.6rem,5.6vw,4.9rem);line-height:.98}
.bloc-tete p:not(.surtitre){color:var(--doux);font-size:1.125rem;max-width:56ch}
.essentiel{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--ligne)}
.essentiel li{display:flex;gap:18px;padding:30px 28px 30px 0;border-bottom:1px solid var(--ligne)}
.essentiel .i{width:28px;height:28px;color:var(--laiton);margin-top:2px}
.essentiel h3{font-size:1.0625rem;font-weight:500;line-height:1.3;margin-bottom:4px}
.essentiel p{color:var(--doux);font-size:.9375rem}
@media(max-width:960px){.essentiel{grid-template-columns:1fr 1fr}}
@media(max-width:580px){.essentiel{grid-template-columns:1fr}}
.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,7vw,112px);align-items:start}
.prix{display:block;font-family:var(--police-titre);font-size:clamp(4.4rem,10vw,8.6rem);line-height:.88;letter-spacing:-.02em;margin-top:22px}
.prix small{display:block;font-size:.28em;letter-spacing:0;color:var(--doux);margin-top:12px}
.tarif-points{display:grid;gap:14px;margin-top:40px;max-width:520px}
.tarif-points li{display:flex;gap:12px;color:rgb(241 236 227/.86)}
.tarif-points .i{color:var(--laiton);margin-top:4px}
.carte{background:var(--surface);border:1px solid var(--ligne);border-radius:20px;padding:clamp(24px,3vw,40px)}
.resa-titre{font-size:2.1rem;line-height:1}
.resa-champ input,.resa-champ select{background:var(--fond);color:var(--texte);color-scheme:dark}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(24px,3vw,40px)}
.condition h3{font-family:var(--police-titre);font-size:1.9rem;line-height:1;margin-bottom:18px}
.condition ul{display:grid;gap:14px;color:var(--doux);font-size:.9375rem;padding:0}
.condition li{padding-top:14px;border-top:1px solid var(--ligne)}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-zone{display:grid;grid-template-columns:minmax(0,400px) 1fr;gap:clamp(32px,6vw,96px)}
@media(max-width:900px){.faq-zone{grid-template-columns:1fr}}
.final{position:relative;min-height:92vh;min-height:92svh;display:grid;align-items:end;overflow:hidden;isolation:isolate}
.final img{position:absolute;inset:-10% 0;width:100%;height:120%;object-fit:cover;z-index:-2}
.final::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgb(13 12 10/.2),rgb(13 12 10/.86))}
.final-texte{padding:0 var(--gouttiere) clamp(56px,12vh,120px);max-width:1100px}
.final h2{font-size:clamp(3.2rem,8.6vw,7.6rem);line-height:.92;margin:18px 0 32px}
.pied{max-width:var(--max);margin:0 auto;padding:72px var(--gouttiere) 96px;display:grid;grid-template-columns:1fr auto;gap:32px;align-items:end;border-top:1px solid var(--ligne)}
.pied-marque{font-family:var(--police-titre);font-size:2.6rem;line-height:1;margin-bottom:10px}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{grid-column:1/-1;color:var(--doux);font-size:.875rem}
@media(max-width:760px){.pied{grid-template-columns:1fr}}
`,
  corps: () => `
${entete()}
<main id="contenu">
  <section class="scene" id="accueil" aria-label="Accueil et visite" data-accueil>
    <div class="scene-cadre" id="visite">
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

  <section class="bloc" id="essentiel" aria-labelledby="t-essentiel">
    <div class="bloc-tete" data-reveal><p class="surtitre">L’essentiel</p><h2 id="t-essentiel">Jusqu’à six, <em>avec cour et jardin.</em></h2></div>
    <div data-reveal>${listeEssentiel()}</div>
  </section>

  <section class="bloc" id="reserver" aria-labelledby="t-reserver">
    <div class="tarifs">
      <div data-reveal>
        <p class="surtitre">Tarifs et réservation</p>
        <h2 id="t-reserver" class="visuellement-cache">Tarifs et réservation</h2>
        <p class="prix">${prix.replace(/ FCFA/, '')}<small>FCFA par jour, ${logement.capacite} personnes au plus</small></p>
        ${listeTarif()}
      </div>
      <div class="carte" data-reveal>${reservation()}</div>
    </div>
  </section>

  <section class="bloc" id="conditions" aria-labelledby="t-conditions">
    <div class="bloc-tete" data-reveal><p class="surtitre">Conditions</p><h2 id="t-conditions">Clair <em>avant d’arriver.</em></h2></div>
    <div data-reveal>${listeConditions()}</div>
  </section>

  <section class="bloc" id="questions" aria-labelledby="t-questions">
    <div class="faq-zone">
      <div class="bloc-tete" data-reveal><p class="surtitre">Questions</p><h2 id="t-questions">Avant de <em>réserver.</em></h2><p>Une autre question ? L’hôte répond sur WhatsApp.</p>${boutonQuestion()}</div>
      <div data-reveal>${listeFaq()}</div>
    </div>
  </section>

  <section class="final" aria-labelledby="t-final">
    ${photo('chambre', '', { sizes: '100vw' })}
    <div class="final-texte" data-reveal>
      <p class="surtitre">${lieu}</p>
      <h2 id="t-final">Vos dates, <em>en un message.</em></h2>
      <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    </div>
  </section>
</main>
${piedDePage()}
`,
  script: `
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
ScrollTrigger.create({trigger:'#essentiel',start:'top 80px',end:'max',toggleClass:{targets:'.tete',className:'est-plein'}});
gsap.from('.scene-titre > *',{autoAlpha:0,y:32,duration:1.1,ease:'power3.out',stagger:.09,delay:.1});
gsap.fromTo('.final img',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.final',start:'top bottom',end:'bottom top',scrub:true}});
MakHomReveler('[data-reveal]');
`,
};
