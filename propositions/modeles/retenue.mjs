/*
 * Version retenue : l'en-tête et l'accueil de la proposition 01 « Visite », tels qu'à son premier écran :
 * la photo du séjour plein écran, le titre et les boutons, fixes, sans défilement.
 * À l'arrivée, l'accueil apparaît une fois par la transition « Volets » : six panneaux s'ouvrent sur la photo.
 * Puis la proposition 05 « Pagne », avec la galerie courbe de la proposition 03 pour la visite.
 * Les photos de la visite sont montrées entières, et chacune s'ouvre en grand au clic (assets/zoom.js).
 * Une seule police sur toute la page, Geist (celle de commun.css) : titres sans capitales forcées, ni italique, ni lettres étirées.
 * Sans animation : l'accueil s'affiche directement, la visite devient une grille de photos entières, légendées et cliquables.
 */
import { boutonQuestion, boutonReserver, dims, entete, galerieJson, ligneTarif, lienZoom, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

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

/* Arrivée de l'accueil (volets). */
const scriptEntree = `
/* Arrivée : six volets s'ouvrent sur la photo, puis le titre monte ligne par ligne. Une seule fois, au chargement. */
(function(){
var accueil=document.querySelector('.scene'),cadre=accueil.querySelector('.scene-photo'),image=cadre.querySelector('img'),voile=accueil.querySelector('.scene-voile'),fenetre=accueil.querySelector('.entree-volets'),volets=gsap.utils.toArray(fenetre.children);
var titre=accueil.querySelector('.scene-titre'),sur=titre.querySelector('.surtitre'),h1=titre.querySelector('h1'),tarif=titre.querySelector('.tarif'),actions=titre.querySelector('.actions'),tete=document.querySelector('.tete');
function montrer(){gsap.set([cadre,titre,tete],{visibility:'visible'});gsap.set(fenetre,{display:'none'})}
/* Page ouverte plus bas (lien vers une section, rechargement) : l'accueil s'affiche sans transition. */
function plusBas(){return window.scrollY>40||(location.hash&&location.hash!=='#accueil')}
if(plusBas()){montrer();return}
/* Le titre est découpé en mots masqués ; le lecteur d'écran lit le titre entier. */
h1.setAttribute('aria-label',h1.textContent.split(' ').filter(Boolean).join(' '));
(function parcourir(noeud){
  Array.prototype.slice.call(noeud.childNodes).forEach(function(n){
    if(n.nodeType===1){parcourir(n);return}
    if(n.nodeType!==3)return;
    var frag=document.createDocumentFragment();
    n.textContent.split(' ').forEach(function(mot,i){
      if(i>0)frag.appendChild(document.createTextNode(' '));
      if(!mot)return;
      var m=document.createElement('span'),mi=document.createElement('span');
      m.className='m';m.setAttribute('aria-hidden','true');mi.className='mi';mi.textContent=mot;m.appendChild(mi);frag.appendChild(m);
    });
    noeud.replaceChild(frag,n);
  });
})(h1);
/* Les mots regroupés par ligne affichée. */
function lignes(){var groupes=[],haut=null;Array.prototype.forEach.call(h1.querySelectorAll('.m'),function(m){var t=Math.round(m.getBoundingClientRect().top);if(haut===null||Math.abs(t-haut)>4){groupes.push([]);haut=t}groupes[groupes.length-1].push(m.firstChild)});return groupes}
var lance=false,ctx=gsap.context(function(){});
function lancer(){
  if(lance)return;lance=true;
  if(plusBas()){montrer();return}
  ctx.add(function(){
    var tl=gsap.timeline({onComplete:function(){gsap.set(fenetre,{display:'none'})}});
    tl.from(image,{scale:1.15,duration:2.4,ease:'power3.out'},0)
      .to(volets,{scaleY:0,duration:1.1,ease:'power4.inOut',stagger:{each:.08,from:'center'},transformOrigin:function(i){return i%2?'50% 100%':'50% 0%'}},.25)
      .from(voile,{autoAlpha:0,duration:1},.9)
      .from(sur,{autoAlpha:0,y:14,duration:.8,ease:'power3.out'},1.2);
    lignes().forEach(function(g,i){tl.from(g,{yPercent:115,duration:1.05,ease:'power4.out'},1.3+i*.12)});
    tl.from(tarif,{autoAlpha:0,y:16,duration:.9,ease:'power3.out'},1.8)
      .from(actions.children,{autoAlpha:0,y:16,duration:.9,ease:'power3.out',stagger:.08},1.9)
      .from(tete,{autoAlpha:0,y:-12,duration:.8,ease:'power2.out'},2.05);
    gsap.set([cadre,titre,tete],{visibility:'visible'});
  });
}
/* On attend les polices (lignes du titre justes), sans jamais attendre plus d'une demi-seconde.
   En cas d'erreur, l'accueil s'affiche tel quel. */
var polices=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
function essayer(){try{lancer()}catch(e){console.error(e);ctx.revert();montrer()}}
polices.then(essayer);setTimeout(essayer,500);
})();
`;

/* Le reste de la page : en-tête plein au défilement, galerie courbe, apparitions. */
const scriptPage = `
// L'en-tête est en dégradé en haut de page, sur la photo ; il devient plein dès qu'on défile,
// pour que le titre ne passe pas sous des liens transparents.
// (Un ScrollTrigger « end:'max' » le rendait de nouveau transparent tout en bas de la page.)
var bandeau=document.querySelector('.tete');
function bandeauPlein(){bandeau.classList.toggle('est-plein',window.scrollY>40)}
window.addEventListener('scroll',bandeauPlein,{passive:true});bandeauPlein();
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
`;

export default {
  id: 'retenue',
  nom: 'Version retenue',
  badge: 'Version retenue',
  resume: 'L’en-tête et l’accueil fixe de Visite, qui apparaît par six volets, puis Pagne avec la galerie courbe de Courbe. Une seule police, Geist. Les photos de la visite sont entières et s’ouvrent en grand au clic.',
  signature: 'Accueil plein écran ouvert par des volets, galerie courbe en 3D, agrandissement au clic',
  vignette: 'sejour',
  anime: true,
  zoom: true,
  polices: ['geist-normal.woff2'],
  theme: '#0d0c0a',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Six places, une cour, un jardin : appartement meublé à Zopah, Abomey-Calavi. ${prix} par jour, électricité selon compteur.`,
  css: `
:root{--fond:#fff;--surface:#fff;--texte:#1d130e;--doux:#6a594b;--ligne:#e6d5bf;--accent:#1d130e;--accent-texte:#fff;--orange:#e2561d;--orange-fonce:#b9421a;--ocre:#e9a633;--rayon:16px}
/* Une seule police partout (Geist, de commun.css), un seul style de titre : demi-gras, sans capitales forcées */
h1,h2,h3,.resa-titre{font-weight:600;letter-spacing:-.025em}
main .btn-secondaire{color:var(--texte);border-width:1.5px}

/* En-tête et accueil : ceux de la proposition 01 « Visite », sombres */
.tete,.scene{--fond:#0d0c0a;--surface:#171512;--texte:#fff;--doux:#aaa398;--ligne:rgba(255,255,255,.14);--accent:#fff;--accent-texte:#0d0c0a;--laiton:#cfae76;color:var(--texte)}
.tete{position:fixed;inset:0 0 auto;z-index:30;display:flex;align-items:center;gap:32px;padding:14px var(--gouttiere);background:rgb(13 12 10/.92);border-bottom:1px solid var(--ligne);transition:background-color .3s ease,border-color .3s ease}
/* Sur la photo : un simple dégradé, sans flou (son bord marquait la photo).
   « border-box » : sinon le dégradé se répète dans la bordure du bas et y trace un trait sombre. */
.anim .tete:not(.est-plein){background:linear-gradient(rgb(13 12 10/.7),rgb(13 12 10/0)) border-box;border-bottom-color:transparent}
@supports(backdrop-filter:blur(1px)){.tete{background:rgb(13 12 10/.8);backdrop-filter:blur(14px)}}
.anim .tete:not(.est-plein){backdrop-filter:none}
.tete-marque{font-size:1.375rem;font-weight:600;letter-spacing:-.025em;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:28px;font-size:.9375rem}
.tete-nav a{color:rgb(255 255 255/.72);text-decoration:none;padding:12px 0;transition:color .2s}
.tete-nav a:hover{color:var(--texte)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

.scene h1 em{font-style:normal;color:var(--ocre)}
.surtitre{font-size:.8125rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--laiton)}
.scene .btn-secondaire{color:var(--texte);border-width:1px;border-color:rgba(255,255,255,.4)}
.tarif{font-size:1.0625rem;color:rgb(255 255 255/.88)}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.scene-titre .actions{margin-top:30px}

/* Accueil : la photo du séjour plein écran, fixe, sans défilement ni transition */
.scene{position:relative;isolation:isolate;display:flex;align-items:flex-end;min-height:100vh;min-height:100svh;overflow:hidden;background:#000}
.scene-photo{position:absolute;inset:0;z-index:-2}
.scene-photo img{width:100%;height:100%;object-fit:cover}
/* Ombres limitées à ce qui en a besoin : un léger dégradé sous l'en-tête, et la colonne du texte (en bas sur écran vertical).
   Le reste de la photo garde sa lumière. Les textes ont une ombre douce pour rester lisibles sur les parties claires. */
.scene-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgb(13 12 10/.4) 0%,rgb(13 12 10/0) 20%)}
.scene-voile{position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,rgb(13 12 10/.74) 0%,rgb(13 12 10/.62) 34%,rgb(13 12 10/.42) 56%,rgb(13 12 10/0) 76%),linear-gradient(0deg,rgb(13 12 10/.55) 0%,rgb(13 12 10/0) 50%)}
.scene .surtitre,.scene h1,.scene .tarif{text-shadow:0 1px 2px rgb(13 12 10/.3),0 2px 22px rgb(13 12 10/.45)}
.scene-titre{padding:120px var(--gouttiere) clamp(56px,10vh,104px);max-width:1180px}
.scene-titre h1{font-size:clamp(2.35rem,5.6vw,5.4rem);line-height:1;letter-spacing:-.035em;margin:18px 0 26px;max-width:16ch}
@media(max-aspect-ratio:1/1){.scene-photo img{object-position:${CADRAGE_PORTRAIT} 50%}.scene-voile{background:linear-gradient(0deg,rgb(13 12 10/.88) 0,rgb(13 12 10/.72) 360px,rgb(13 12 10/.5) 500px,rgb(13 12 10/0) 660px)}}
/* Sur écran vertical, l'ombre est mesurée depuis le bas en pixels : elle suit le texte (posé en bas), quelle que soit la hauteur de l'écran. */

/* Arrivée sur la page, une seule fois : six volets s'ouvrent sur la photo, puis le titre monte ligne par ligne.
   Avant le lancement, l'accueil reste caché derrière les volets. */
.anim .scene-photo,.anim .scene-titre,.anim .tete{visibility:hidden}
.scene-titre{position:relative;z-index:1}
.entree-volets{position:absolute;inset:0;z-index:0;display:none;grid-template-columns:repeat(6,1fr);pointer-events:none}
.anim .entree-volets{display:grid}
.entree-volets span{background:#0d0c0a;margin:0 -1px}
/* Boutons animés par GSAP : une transition CSS sur transform les laisserait décalés. */
.scene .actions .btn{transition-property:background-color,color,border-color,filter}
/* Titre découpé en mots, chacun dans un masque, pour le faire monter ligne par ligne */
.scene h1 .m{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .16em;margin:0 -.1em -.16em}
.scene h1 .mi{display:inline-block}

/* Bandeau des chiffres : six chiffres sur une grille de trois colonnes égales (deux sur écran étroit),
   chacun sous un filet fin, comme une fiche technique. Les légendes tiennent sur deux lignes. */
.chiffres{background:var(--orange);color:var(--texte)}
.chiffres ul{max-width:var(--max);margin:0 auto;padding:clamp(48px,8vh,88px) var(--gouttiere);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(36px,5vh,56px) clamp(32px,5vw,72px)}
.chiffres li{padding-top:clamp(20px,3vh,28px);border-top:1.5px solid rgb(29 19 14/.3)}
.chiffres strong{display:block;font-weight:600;font-size:clamp(2.4rem,5vw,4.4rem);line-height:1;letter-spacing:-.035em}
.chiffres span{display:block;margin-top:12px;font-weight:600;max-width:24ch}
@media(max-width:860px){.chiffres ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 28px}}

.zone{max-width:var(--max);margin:0 auto;padding:clamp(88px,14vh,152px) var(--gouttiere)}
.zone-tete{display:grid;gap:14px;margin-bottom:clamp(40px,6vh,64px);max-width:880px}
.zone-tete h2{font-size:clamp(2rem,4.8vw,4rem);line-height:1.02}
.zone-tete p{font-size:1.25rem;color:var(--doux);max-width:48ch}

.sombre{--fond:#1d130e;--texte:#fff;--doux:#cbb9a6;--ligne:rgba(255,255,255,.16);--accent:#e9a633;--accent-texte:#1d130e;background:var(--fond);color:var(--texte)}
.sombre .zone-tete h2 span{color:var(--ocre)}

/* La visite, sans animation : une grille de photos entières */
.galerie-cadre{max-width:var(--max);margin:0 auto;padding:clamp(88px,14vh,152px) var(--gouttiere)}
.galerie-tete{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:clamp(32px,5vh,56px)}
.galerie-tete h2{font-size:clamp(2rem,4.8vw,4rem);line-height:1.02}
.galerie-aide{margin-top:12px;color:var(--doux);font-weight:600}
.aide-tactile{display:none}
@media(hover:none) and (pointer:coarse){.aide-souris{display:none}.aide-tactile{display:inline}}
.galerie-compteur{display:none}
.anneau{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 24px}
@media(max-width:700px){.anneau{grid-template-columns:minmax(0,1fr)}}
.vue-lien{border-radius:16px;overflow:hidden}
.vue-lien img{width:100%;height:auto}
.vue figcaption{display:grid;gap:6px;margin-top:16px}
.vue-num{font-weight:600;color:var(--ocre);line-height:1;font-variant-numeric:tabular-nums}
.vue-nom{font-weight:600;font-size:clamp(1.3rem,1.9vw,1.75rem);line-height:1.1;letter-spacing:-.025em}
.vue-texte{color:var(--doux);font-size:.9375rem;max-width:48ch}

/* La visite animée : mur incurvé vu de l'intérieur, qui tourne pièce après pièce */
.anim .galerie-cadre{position:relative;max-width:none;height:100vh;height:100svh;display:grid;grid-template-rows:auto minmax(0,1fr);padding:100px var(--gouttiere) 20px;overflow:hidden}
.anim .galerie-tete{margin-bottom:0}
.anim .galerie-tete h2{font-size:clamp(1.9rem,3.6vw,3.2rem)}
.anim .galerie-compteur{display:block;font-weight:600;font-size:clamp(1.25rem,2.2vw,1.875rem);line-height:1;color:var(--ocre);font-variant-numeric:tabular-nums}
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
.essentiel h3{font-size:1.0625rem;letter-spacing:-.01em;margin-bottom:4px}
.essentiel p{color:var(--doux);font-size:.9375rem}
@media(max-width:960px){.essentiel{grid-template-columns:1fr 1fr}}
@media(max-width:580px){.essentiel{grid-template-columns:1fr}}

.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,7vw,112px);align-items:start}
.tarifs > *{min-width:0}
.prix{font-weight:600;font-size:clamp(3rem,6.4vw,5.6rem);line-height:.95;letter-spacing:-.04em;margin:12px 0}
.prix small{display:block;font-size:max(.3em,1rem);font-weight:500;letter-spacing:0;margin-top:12px}
.tarif-points{display:grid;gap:12px;margin-top:32px}
.tarif-points li{display:flex;gap:12px}
.tarif-points .i{color:var(--ocre);margin-top:4px}
.carte{--fond:#fff;--texte:#1d130e;--doux:#6a594b;--ligne:#e6d5bf;--accent:#1d130e;--accent-texte:#fff;background:var(--fond);color:var(--texte);border-radius:28px;padding:clamp(24px,3vw,40px)}
.resa-titre{font-size:1.75rem;line-height:1}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.condition{padding:24px;border-radius:22px;background:var(--surface);border:1.5px solid var(--texte)}
.condition h3{font-size:1.25rem;line-height:1.1;margin-bottom:14px}
.condition ul{display:grid;gap:10px;padding:0;color:var(--doux);font-size:.9375rem}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-liste summary{font-weight:600}
.final{background:var(--ocre);color:#1d130e;text-align:center}
.final .zone-tete{margin-inline:auto;justify-items:center}
.final .actions{justify-content:center}
.final .btn-secondaire{color:#1d130e}
.pied{max-width:var(--max);margin:0 auto;padding:56px var(--gouttiere) 96px;display:grid;grid-template-columns:1fr auto;gap:28px;align-items:end}
.pied-marque{font-weight:600;font-size:clamp(3rem,10vw,7.5rem);line-height:.95;letter-spacing:-.05em;margin-bottom:16px}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.zoom{color:#fff}.zoom :focus-visible{outline-color:#fff}.zoom-texte{color:rgb(255 255 255/.78)}
.pied-bas{grid-column:1/-1;color:var(--doux);font-size:.875rem}
@media(max-width:760px){.pied{grid-template-columns:1fr}}
`,
  corps: () => `
${entete()}
<main id="contenu">
  <section class="scene" id="accueil" aria-label="Accueil" data-accueil>
    <div class="scene-photo">${photo(pieces[0].photo, pieces[0].alt, { prioritaire: true, sizes: '100vw' })}</div>
    <div class="scene-voile" aria-hidden="true"></div>
    <div class="entree-volets" aria-hidden="true">${'<span></span>'.repeat(6)}</div>
    <div class="scene-titre">
      <p class="surtitre">${logement.quartier} · ${logement.ville}</p>
      <h1>Un appartement meublé de <em>03 chambres et un salon très spacieux, ouvert sur la lumière.</em></h1>
      <p class="tarif">${ligneTarif({ electricite: false })}</p>
      <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    </div>
  </section>

  <section class="chiffres" aria-label="En bref">
    <ul role="list">
      <li data-reveal><strong>${montant}</strong><span>FCFA par jour</span></li>
      <li data-reveal><strong>${logement.chambres}</strong><span>chambres</span></li>
      <li data-reveal><strong>${logement.salons}</strong><span>salon</span></li>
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
  script: `${scriptEntree}${scriptPage}`,
  scriptPage,
};
