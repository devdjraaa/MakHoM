/*
 * Version retenue : la proposition 05 « Pagne » (couleurs des coussins, titre géant qui glisse),
 * avec la galerie courbe de la proposition 03 pour la visite.
 * Les photos sont toujours montrées entières, jamais recadrées, et chacune s'ouvre en grand au clic (assets/zoom.js).
 * Sans animation : la visite devient une grille de photos entières, légendées et cliquables.
 */
import { boutonQuestion, boutonReserver, dims, entete, galerieJson, lienZoom, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

// Hauteur des cartes de la galerie : celle de la photo la plus haute, pour qu'aucune ne soit coupée.
const RATIO = Math.max(...pieces.map((p) => dims(p.photo).hauteur / dims(p.photo).largeur)).toFixed(4);
const total = String(pieces.length).padStart(2, '0');
// Montant sans l'unité (« 30 000 »), quelle que soit l'espace placée avant « FCFA ».
const montant = prix.replace(/\s*FCFA$/, '');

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
  resume: 'Pagne, avec la galerie courbe de Courbe pour la visite. Les photos sont montrées entières et s’ouvrent en grand au clic.',
  signature: 'Galerie courbe en 3D, photos entières, agrandissement au clic',
  vignette: 'salon',
  anime: true,
  zoom: true,
  theme: '#fbf3e7',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Six places, une cour, un jardin : appartement meublé à Zopah, Abomey-Calavi. ${prix} par jour, électricité selon compteur.`,
  css: `
:root{--fond:#fbf3e7;--surface:#fffaf2;--texte:#1d130e;--doux:#6a594b;--ligne:#e6d5bf;--accent:#1d130e;--accent-texte:#fbf3e7;--orange:#e2561d;--orange-fonce:#b9421a;--ocre:#e9a633;--police-titre:'Archivo',system-ui,sans-serif;--police-texte:'Archivo',system-ui,sans-serif;--rayon:16px}
body{font-stretch:100%}
h1,h2,h3,.resa-titre{font-weight:850;font-stretch:125%;text-transform:uppercase;letter-spacing:-.015em}
.etiquette{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border:1.5px solid var(--texte);border-radius:999px;font-size:.875rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.btn{font-weight:700}
.btn-secondaire{color:var(--texte);border-width:1.5px}
.tete{position:fixed;inset:12px 12px auto;z-index:30;display:flex;align-items:center;gap:28px;padding:8px 8px 8px 22px;background:rgb(251 243 231/.9);backdrop-filter:blur(12px);border:1.5px solid var(--texte);border-radius:999px}
.tete-marque{font-weight:900;font-stretch:125%;font-size:1.25rem;text-transform:uppercase;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:24px;font-size:.9375rem;font-weight:600}
.tete-nav a{text-decoration:none;padding:12px 0}
.tete-nav a:hover{color:var(--orange-fonce)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

/* Accueil : la photo du salon, entière */
.haut{padding:110px var(--gouttiere) clamp(48px,8vh,96px);overflow:hidden}
.haut-tete{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:clamp(24px,4vh,48px)}
.cri{display:grid;font-size:clamp(2.4rem,9.2vw,10rem);line-height:.86;letter-spacing:-.03em}
.l{display:block;white-space:nowrap}
.l2{justify-self:end;color:var(--orange)}
.haut-bas{display:grid;grid-template-columns:7fr 5fr;gap:clamp(24px,4vw,56px);align-items:start;margin-top:clamp(28px,5vh,56px)}
.haut-bas > *{min-width:0}
.haut-lien{border-radius:28px;overflow:hidden}
.haut-lien img{width:100%;height:auto}
.haut-phrase{font-size:clamp(1.25rem,2vw,1.6rem);line-height:1.3;font-weight:500;margin-bottom:16px}
.tarif{font-weight:600;margin-bottom:24px}
.actions{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:860px){.haut-bas{grid-template-columns:1fr}.l{white-space:normal}}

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
  <section class="haut" id="accueil" aria-label="Accueil" data-accueil>
    <div class="haut-tete"><p class="etiquette">${logement.type}</p><p class="etiquette">${logement.quartier} · ${logement.ville}</p></div>
    <h1 class="cri"><span class="visuellement-cache">Appartement meublé à Zopah : </span><span class="l l1" data-a>Six places,</span><span class="l l2" data-a>une cour,</span><span class="l l3" data-a>un jardin.</span></h1>
    <div class="haut-bas">
      <figure class="haut-photo">${lienZoom('salon', pieces[1].alt, { classe: 'haut-lien', prioritaire: true, sizes: '(max-width: 860px) 92vw, 56vw' })}</figure>
      <div>
        <p class="haut-phrase">Un appartement meublé à ${logement.quartier}, avec une place pour la voiture dans la cour.</p>
        <p class="tarif">${prix} par jour · électricité selon compteur</p>
        <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
      </div>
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
gsap.from('.cri .l',{yPercent:60,autoAlpha:0,duration:1.1,ease:'power4.out',stagger:.1,delay:.05});
var decalages=[-7,6,-4];
gsap.utils.toArray('.cri .l').forEach(function(l,i){gsap.to(l,{xPercent:decalages[i],ease:'none',scrollTrigger:{trigger:'.haut',start:'top top',end:'bottom top',scrub:true}});});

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
