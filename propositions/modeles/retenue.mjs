/*
 * Version retenue : l'en-tête et l'accueil de la proposition 01 « Visite », tels qu'à son premier écran :
 * la photo du séjour plein écran, le titre et les boutons, fixes, sans défilement ni transition.
 * Puis la proposition 05 « Pagne », avec la galerie courbe de la proposition 03 pour la visite.
 * Les photos de la visite sont montrées entières, et chacune s'ouvre en grand au clic (assets/zoom.js).
 * Sans animation : la visite devient une grille de photos entières, légendées et cliquables.
 */
import { boutonQuestion, boutonReserver, dims, entete, galerieJson, icone, ligneTarif, lienZoom, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

// Montant sans l'unité (« 30 000 »), quelle que soit l'espace placée avant « FCFA ».
const montant = prix.replace(/\s*FCFA$/, '');

// Cadrage horizontal de la photo d'accueil sur écran vertical, pour garder les fauteuils.
const CADRAGE_PORTRAIT = '66%';

// Hauteur des cartes de la galerie : celle de la photo la plus haute, pour qu'aucune ne soit coupée.
const RATIO = Math.max(...pieces.map((p) => dims(p.photo).hauteur / dims(p.photo).largeur)).toFixed(4);
const total = String(pieces.length).padStart(2, '0');

const vues = () => pieces
  .map((p, i) => `<li class="vue" style="--i:${i}">
      <figure>
        ${lienZoom(p.photo, p.alt, { classe: 'vue-lien', sizes: '(max-width: 700px) 84vw, 760px', impatient: true })}
        <figcaption><span class="vue-num">${String(i + 1).padStart(2, '0')}</span><span class="vue-nom">${p.nom}</span><span class="vue-texte">${p.texte}</span></figcaption>
      </figure>
    </li>`)
  .join('');

export default {
  id: 'retenue',
  nom: 'Version retenue',
  badge: 'Version retenue',
  resume: 'L’en-tête et l’accueil fixe de Visite, puis Pagne avec la galerie courbe de Courbe. Les photos de la visite sont entières et s’ouvrent en grand au clic.',
  signature: 'Accueil plein écran fixe, galerie courbe en 3D, agrandissement au clic',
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

.scene h1{font-family:var(--police-titre);font-weight:400;font-stretch:100%;text-transform:none;letter-spacing:-.01em}
.scene h1 em{color:var(--laiton)}
.surtitre{font-size:.8125rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--laiton)}
.scene .btn-secondaire{color:var(--texte);border-width:1px;border-color:rgba(241,236,227,.4)}
.tarif{font-size:1.0625rem;color:rgb(241 236 227/.88)}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.scene-titre .actions{margin-top:30px}

/* Accueil : la photo du séjour plein écran, fixe, sans défilement ni transition */
.scene{position:relative;isolation:isolate;display:flex;align-items:flex-end;min-height:100vh;min-height:100svh;overflow:hidden;background:#000}
.scene-photo{position:absolute;inset:0;z-index:-2}
.scene-photo img{width:100%;height:100%;object-fit:cover}
.scene-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgb(13 12 10/.5) 0%,rgb(13 12 10/0) 24%,rgb(13 12 10/0) 46%,rgb(13 12 10/.82) 100%)}
.scene-voile{position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,rgb(13 12 10/.78) 0%,rgb(13 12 10/.5) 38%,rgb(13 12 10/0) 68%),linear-gradient(0deg,rgb(13 12 10/.6) 0%,rgb(13 12 10/0) 45%)}
.scene-titre{padding:120px var(--gouttiere) clamp(56px,10vh,104px);max-width:1180px}
.scene-titre h1{font-size:clamp(3.1rem,8.4vw,8rem);line-height:.93;margin:20px 0 28px}
.scene-indice{position:absolute;right:var(--gouttiere);bottom:clamp(44px,9vh,100px);display:flex;align-items:center;gap:10px;font-size:.8125rem;letter-spacing:.16em;text-transform:uppercase;color:rgb(241 236 227/.75)}
.scene-rail{position:absolute;right:var(--gouttiere);top:50%;transform:translateY(-50%);display:grid;gap:14px;list-style:none;margin:0;padding:18px 0 18px 28px;font-size:.8125rem;letter-spacing:.06em;color:rgb(241 236 227/.78);text-shadow:0 1px 10px rgb(0 0 0/.7);background:radial-gradient(closest-side,rgb(13 12 10/.42),rgb(13 12 10/0))}
.scene-rail li{display:flex;align-items:center;justify-content:flex-end;gap:12px}
.scene-rail li::after{content:'';width:16px;height:1px;background:currentColor}
.scene-rail li.actif{color:var(--texte)}
.scene-rail li.actif::after{width:40px;background:var(--laiton)}
@media(max-width:760px){.scene-rail,.scene-indice{display:none}}
@media(max-aspect-ratio:1/1){.scene-photo img{object-position:${CADRAGE_PORTRAIT} 50%}}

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

/* La visite, sans animation : une grille de photos entières */
.galerie-cadre{max-width:var(--max);margin:0 auto;padding:clamp(88px,14vh,152px) var(--gouttiere)}
.galerie-tete{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:clamp(32px,5vh,56px)}
.galerie-tete h2{font-size:clamp(1.9rem,6.4vw,5.6rem);line-height:.9}
.galerie-aide{margin-top:12px;color:var(--doux);font-weight:600}
.aide-tactile{display:none}
@media(hover:none) and (pointer:coarse){.aide-souris{display:none}.aide-tactile{display:inline}}
.galerie-compteur{display:none}
.anneau{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 24px}
@media(max-width:700px){.anneau{grid-template-columns:minmax(0,1fr)}}
.vue-lien{border-radius:16px;overflow:hidden}
.vue-lien img{width:100%;height:auto}
.vue figcaption{display:grid;gap:6px;margin-top:16px}
.vue-num{font-weight:900;font-stretch:125%;color:var(--ocre);line-height:1}
.vue-nom{font-weight:850;font-stretch:125%;text-transform:uppercase;font-size:clamp(1.4rem,2.2vw,2rem);line-height:.95;letter-spacing:-.015em}
.vue-texte{color:var(--doux);font-size:.9375rem;max-width:48ch}

/* La visite animée : mur incurvé vu de l'intérieur, qui tourne pièce après pièce */
.anim .galerie-cadre{position:relative;max-width:none;height:100vh;height:100svh;display:grid;grid-template-rows:auto minmax(0,1fr);padding:100px var(--gouttiere) 20px;overflow:hidden}
.anim .galerie-tete{margin-bottom:0}
.anim .galerie-tete h2{font-size:clamp(1.9rem,4.2vw,3.8rem)}
.anim .galerie-compteur{display:block;font-weight:900;font-stretch:125%;font-size:clamp(1.25rem,2.4vw,2rem);line-height:1;color:var(--ocre);font-variant-numeric:tabular-nums}
.anim .galerie-scene{position:relative;perspective:var(--P,2400px);perspective-origin:50% 42%}
.anim .anneau{--ratio:${RATIO};display:block;position:absolute;left:50%;top:42%;width:var(--w,700px);height:calc(var(--w,700px)*var(--ratio));transform-style:preserve-3d;transform:translate(-50%,-50%) translateZ(var(--R,1200px)) rotateY(var(--rot,0deg))}
/* L'anneau est placé devant les photos dans l'espace 3D : il laisse passer les clics jusqu'à elles. */
.anim .anneau{pointer-events:none}
.anim .vue{pointer-events:auto;position:absolute;inset:0;transform:rotateY(calc(var(--i)*-36deg)) translateZ(calc(var(--R,1200px)*-1));backface-visibility:hidden;will-change:opacity}
.anim .vue figcaption{position:absolute;left:0;right:0;top:calc(100% + 18px);margin:0;opacity:0;transition:opacity .4s ease}
.anim .vue.devant figcaption{opacity:1}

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
    <div class="scene-photo">${photo(pieces[0].photo, pieces[0].alt, { prioritaire: true, sizes: '100vw' })}</div>
    <div class="scene-voile" aria-hidden="true"></div>
    <div class="scene-titre">
      <p class="surtitre">${logement.quartier} · ${logement.ville}</p>
      <h1>Un appartement meublé, <em>ouvert sur la lumière.</em></h1>
      <p class="tarif">${ligneTarif()}</p>
      <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    </div>
    <p class="scene-indice" aria-hidden="true">${icone('bas')}Défilez pour visiter</p>
    <ol class="scene-rail" aria-hidden="true">${pieces.map((p, i) => `<li${i === 0 ? ' class="actif"' : ''}>${p.court}</li>`).join('')}</ol>
  </section>

  <section class="chiffres" aria-label="En bref">
    <ul role="list">
      <li data-reveal><strong>${montant}</strong><span>FCFA par jour</span></li>
      <li data-reveal><strong>${logement.capacite}</strong><span>personnes au plus</span></li>
      <li data-reveal><strong>${logement.vehicules}</strong><span>véhicule dans la cour</span></li>
      <li data-reveal><strong>${logement.annulationJours}&nbsp;j</strong><span>pour annuler gratuitement avant l’arrivée</span></li>
    </ul>
  </section>

  <section class="galerie sombre" id="visite" aria-labelledby="t-visite">
    <div class="galerie-cadre">
      <div class="galerie-tete">
        <div>
          <h2 id="t-visite">La visite</h2>
          <p class="galerie-aide"><span class="aide-souris">Cliquez sur une photo pour l’agrandir.</span><span class="aide-tactile">Touchez une photo pour l’agrandir.</span></p>
        </div>
        <p class="galerie-compteur" aria-hidden="true"><span data-compteur>01</span> / ${total}</p>
      </div>
      <div class="galerie-scene"><ol class="anneau" role="list">${vues()}</ol></div>
    </div>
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
// L'en-tête est en dégradé en haut de page, sur la photo ; il devient plein dès qu'on défile,
// pour que le titre ne passe pas sous des liens transparents.
ScrollTrigger.create({trigger:'.scene',start:'top -40px',end:'max',toggleClass:{targets:'.tete',className:'est-plein'}});
/* Galerie courbe : les photos gardent leur format, la carte prend la hauteur de la plus haute. */
var anneau=document.querySelector('.anneau'),scene=document.querySelector('.galerie-scene'),vues=gsap.utils.toArray('.vue'),compteur=document.querySelector('[data-compteur]');
var legendes=vues.map(function(v){return v.querySelector('figcaption')});
var n=vues.length,PAS=36,etat={rot:0},RATIO=${RATIO};
function mesurer(){
  var l=window.innerWidth,H=scene.clientHeight;
  var w=Math.min(l*(l<700?.84:.52),760);
  anneau.style.setProperty('--w',w+'px');
  var cap=0;legendes.forEach(function(f){cap=Math.max(cap,f.offsetHeight)});
  var maxi=(H-cap-18-16)/RATIO;
  if(w>maxi){w=Math.max(160,maxi);anneau.style.setProperty('--w',w+'px');}
  // Photo et légende centrées ensemble dans la hauteur disponible.
  var h=w*RATIO,cy=Math.max(8,(H-(h+18+cap))/2)+h/2;
  anneau.style.top=cy+'px';scene.style.perspectiveOrigin='50% '+cy+'px';
  var R=1.06*w/(2*Math.sin(PAS/2*Math.PI/180));
  anneau.style.setProperty('--R',R+'px');scene.style.setProperty('--P',(R*1.9)+'px');
}
function rendre(){anneau.style.setProperty('--rot',etat.rot+'deg');var k=Math.max(0,Math.min(n-1,Math.round(etat.rot/PAS)));
  vues.forEach(function(c,i){var a=Math.abs(etat.rot-i*PAS);c.style.opacity=a>80?0:Math.max(0,1-a/120);c.style.visibility=a>80?'hidden':'visible';c.classList.toggle('devant',a<9)});
  compteur.textContent=String(k+1).padStart(2,'0');}
mesurer();rendre();
ScrollTrigger.addEventListener('refreshInit',mesurer);
// Une rotation par pièce, puis une pause : chaque photo reste de face un instant.
var tour=gsap.timeline({scrollTrigger:{trigger:'.galerie-cadre',start:'top top',end:function(){return '+='+window.innerHeight*(n-1)*.9},pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});
tour.addLabel('vue0',.12).to({},{duration:.25});
for(var j=1;j<n;j++){tour.to(etat,{rot:j*PAS,duration:1,ease:'power1.inOut',onUpdate:rendre}).addLabel('vue'+j,'+=.225').to({},{duration:.45});}
// Au clavier, la photo qui reçoit le focus vient de face.
vues.forEach(function(v,i){var lien=v.querySelector('a');lien.addEventListener('focus',function(){
  try{if(!lien.matches(':focus-visible'))return}catch(e){}
  var st=tour.scrollTrigger,y=st.start+(tour.labels['vue'+i]/tour.duration())*(st.end-st.start);
  if(lenis)lenis.scrollTo(y,{duration:.8});else window.scrollTo(0,y);});});
MakHomReveler('[data-reveal]');
`,
};
