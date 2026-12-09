/*
 * Banc d'essai des transitions d'apparition de l'accueil, sur la version retenue telle quelle.
 * La 06 « Volets » a été choisie : c'est celle de la version retenue. Ce banc garde les dix pour comparaison.
 * Une barre en bas de l'écran passe d'une transition à l'autre et la rejoue (?t=1 à ?t=10 dans l'adresse).
 * Chaque transition ne joue qu'une fois, à l'arrivée sur la page : aucun effet au défilement.
 * Sans animation (mouvement réduit, scripts absents) : l'accueil s'affiche directement, la barre est masquée.
 */
import retenue from './retenue.mjs';
import { logement } from '../partiels.mjs';

const TRANSITIONS = [
  ['Fondu lent', 'La photo sort du noir en se posant doucement, puis le texte monte.'],
  ['Lumière du jour', 'La pièce s’éclaire comme au lever du jour ; un reflet de lumière traverse la photo.'],
  ['Mise au point', 'La photo passe du flou au net, comme un objectif qui fait le point ; les mots suivent.'],
  ['Rideau', 'La photo se dévoile de bas en haut ; le titre monte ligne par ligne.'],
  ['Ouverture', 'La photo s’ouvre depuis un cadre au centre jusqu’au plein écran.'],
  ['Volets', 'Six panneaux s’ouvrent tour à tour sur la photo.'],
  ['Travelling', 'Un lent mouvement de caméra ; le texte se dévoile de gauche à droite.'],
  ['Typographie d’abord', 'Le titre s’écrit sur fond noir, puis la photo apparaît derrière lui.'],
  ['Trait d’or', 'Un fin trait doré se trace, puis le texte, puis la photo.'],
  ['Signature', 'Un écran de marque avec un trait de chargement, qui se lève sur l’accueil.'],
];

const ajouts = {
  // Éléments propres à certaines transitions, masqués tant qu'elles ne jouent pas (les volets sont déjà dans la version retenue).
  scene: `<div class="entree-lumiere" aria-hidden="true"></div>`,
  marque: `<div class="entree-marque" aria-hidden="true"><p class="entree-marque-nom">${logement.marque}</p><span class="entree-marque-trait"></span><p class="entree-marque-lieu">${logement.quartier} · ${logement.ville}</p></div>`,
  barre: `<div class="essai" role="region" aria-label="Choix de la transition d’accueil">
  <a class="essai-retour" href="../index.html" aria-label="Retour aux propositions">←<span>&nbsp;Propositions</span></a>
  <button type="button" data-essai="prec" aria-label="Transition précédente">‹</button>
  <p class="essai-etat" aria-live="polite"><span data-essai-num>01</span>/${TRANSITIONS.length} · <b data-essai-nom>${TRANSITIONS[0][0]}</b></p>
  <button type="button" data-essai="suiv" aria-label="Transition suivante">›</button>
  <button type="button" class="essai-rejouer" data-essai="rejouer">Rejouer</button>
</div>`,
};

export default {
  ...retenue,
  id: 'transitions',
  nom: 'Transitions d’accueil',
  badge: 'Transitions',
  resume: `${TRANSITIONS.length} façons de faire apparaître l’accueil, à comparer sur la version retenue. Chacune joue une seule fois, à l’arrivée. La 06 « Volets » est retenue.`,
  signature: TRANSITIONS.map(([nom]) => nom).join(' · '),
  vignette: 'sejour',
  transitions: TRANSITIONS,
  css: `${retenue.css}
/* ---------- Banc d'essai des transitions d'accueil ---------- */
.maquette{display:none}
/* L'accueil caché avant le lancement, les boutons sans transition CSS sur transform et le titre en mots masqués
   viennent de la version retenue. Les volets n'y paraissent ici que pour la transition 06. */
.anim .entree-volets{display:none}
.anim.entree-6 .entree-volets{display:grid}
.entree-lumiere{position:absolute;inset:0;z-index:-1;pointer-events:none;visibility:hidden;background:linear-gradient(105deg,rgb(255 236 200/0) 30%,rgb(255 236 200/.34) 50%,rgb(255 236 200/0) 70%);mix-blend-mode:screen}
.entree-9 .surtitre::before{content:'';display:inline-block;width:56px;height:1px;margin-right:16px;vertical-align:middle;background:#cfae76;transform:scaleX(var(--trait,1));transform-origin:0 50%}
.entree-marque{position:fixed;inset:0;z-index:65;display:none;place-content:center;justify-items:center;gap:18px;background:#0d0c0a;color:#f1ece3;text-align:center}
.entree-10 .entree-marque{display:grid}
.entree-marque-nom{font-weight:600;font-size:clamp(2.6rem,6vw,4.4rem);line-height:1;letter-spacing:-.04em}
.entree-marque-trait{display:block;width:160px;height:1px;background:#cfae76;transform-origin:0 50%}
.entree-marque-lieu{font:500 .75rem/1 'Geist',system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#cfae76}

.essai{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:70;display:flex;align-items:center;gap:2px;max-width:calc(100vw - 20px);padding:5px;border-radius:999px;background:rgb(20 20 20/.88);backdrop-filter:blur(10px);color:#fff;font:500 .875rem/1 'Geist',system-ui,sans-serif;box-shadow:0 12px 32px -12px rgb(0 0 0/.55)}
.essai button,.essai a{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:inherit;font:inherit;text-decoration:none;cursor:pointer}
.essai button:hover,.essai a:hover{background:rgb(255 255 255/.12)}
.essai button[data-essai="prec"],.essai button[data-essai="suiv"]{font-size:1.25rem;padding:0}
.essai-etat{min-width:0;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.essai-etat b{font-weight:600}
.essai .essai-rejouer{background:#efe6d4;color:#0d0c0a;font-weight:600}
.essai .essai-rejouer:hover{background:#fff}
html:not(.anim) .essai{display:none}
@media(max-width:520px){.essai-retour span{display:none}.essai{font-size:.8125rem}.essai .essai-rejouer{padding:0 10px}}
`,
  corps: () => {
    const html = retenue.corps();
    const voile = '<div class="scene-voile" aria-hidden="true"></div>';
    if (!html.includes(voile)) throw new Error('transitions : voile de l’accueil introuvable');
    return `${ajouts.marque}\n${html.replace(voile, `${voile}\n    ${ajouts.scene}`)}\n${ajouts.barre}`;
  },
  script: `${retenue.scriptPage}
/* ---------- Transitions d'accueil ---------- */
(function(){
var html=document.documentElement,accueil=document.querySelector('.scene'),cadre=accueil.querySelector('.scene-photo'),image=cadre.querySelector('img'),voile=accueil.querySelector('.scene-voile'),lumiere=accueil.querySelector('.entree-lumiere'),volets=gsap.utils.toArray('.entree-volets span');
var titre=accueil.querySelector('.scene-titre'),sur=titre.querySelector('.surtitre'),h1=titre.querySelector('h1'),tarif=titre.querySelector('.tarif'),actions=titre.querySelector('.actions'),tete=document.querySelector('.tete');
var marque=document.querySelector('.entree-marque'),marqueNom=marque.querySelector('.entree-marque-nom'),marqueTrait=marque.querySelector('.entree-marque-trait'),marqueLieu=marque.querySelector('.entree-marque-lieu');
var NOMS=${JSON.stringify(TRANSITIONS.map(([nom]) => nom))};

/* Le titre est découpé une fois en mots masqués ; le lecteur d'écran lit le titre entier. */
function decouper(el){
  el.setAttribute('aria-label',el.textContent.split(' ').filter(Boolean).join(' '));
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
  })(el);
}
decouper(h1);
function mots(filtre){return Array.prototype.filter.call(h1.querySelectorAll('.mi'),filtre||function(){return true})}
/* Les mots regroupés par ligne affichée, pour faire monter le titre ligne après ligne. */
function lignes(){var groupes=[],haut=null;Array.prototype.forEach.call(h1.querySelectorAll('.m'),function(m){var t=Math.round(m.getBoundingClientRect().top);if(haut===null||Math.abs(t-haut)>4){groupes.push([]);haut=t}groupes[groupes.length-1].push(m.firstChild)});return groupes}
function monterLignes(tl,t,pas){lignes().forEach(function(g,i){tl.from(g,{yPercent:115,duration:1.05,ease:'power4.out'},t+i*(pas||.12))})}
function finTexte(tl,t){
  tl.from(tarif,{autoAlpha:0,y:16,duration:.9,ease:'power3.out'},t)
    .from(actions.children,{autoAlpha:0,y:16,duration:.9,ease:'power3.out',stagger:.08},t+.1)
    .from(tete,{autoAlpha:0,y:-12,duration:.8,ease:'power2.out'},t+.25);
}

var V=[
  function(tl){ /* 1. Fondu lent */
    tl.from(image,{autoAlpha:0,scale:1.12,duration:2.6,ease:'power2.out'},0)
      .from(voile,{autoAlpha:0,duration:1.6,ease:'power1.out'},.3)
      .from([sur,h1],{autoAlpha:0,y:28,duration:1.2,ease:'power3.out',stagger:.14},1);
    finTexte(tl,1.35);
  },
  function(tl){ /* 2. Lumière du jour */
    tl.fromTo(image,{filter:'brightness(.18) saturate(.5)'},{filter:'brightness(1) saturate(1)',duration:2.4,ease:'power2.inOut',clearProps:'filter'},0)
      .fromTo(lumiere,{xPercent:-100,autoAlpha:1},{xPercent:100,duration:2.2,ease:'power2.inOut'},.5)
      .set(lumiere,{autoAlpha:0})
      .from(voile,{autoAlpha:0,duration:1.4},.6)
      .from(sur,{autoAlpha:0,y:14,duration:.9,ease:'power3.out'},1)
      .from(mots(function(m){return !m.closest('em')}),{yPercent:115,duration:1,ease:'power4.out',stagger:.06},1.1)
      .fromTo(mots(function(m){return m.closest('em')}),{autoAlpha:0,textShadow:'0 0 28px rgba(207,174,118,.9)'},{autoAlpha:1,textShadow:'0 0 0px rgba(207,174,118,0)',duration:1.5,ease:'power2.out',stagger:.08,clearProps:'textShadow'},1.5);
    finTexte(tl,2);
  },
  function(tl){ /* 3. Mise au point */
    tl.fromTo(image,{filter:'blur(18px) brightness(1.15)',scale:1.1},{filter:'blur(0px) brightness(1)',scale:1,duration:1.9,ease:'power2.out',clearProps:'filter'},0)
      .from(voile,{autoAlpha:0,duration:1.2},.4)
      .from(sur,{autoAlpha:0,filter:'blur(6px)',duration:1,ease:'power2.out',clearProps:'filter'},.8)
      .from(mots(),{autoAlpha:0,filter:'blur(10px)',duration:1.1,ease:'power2.out',stagger:.06,clearProps:'filter'},.95);
    finTexte(tl,1.6);
  },
  function(tl){ /* 4. Rideau */
    tl.fromTo(cadre,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'power4.inOut',clearProps:'clipPath'},0)
      .from(image,{scale:1.3,duration:2.2,ease:'power3.out'},0)
      .from(voile,{autoAlpha:0,duration:1},.9)
      .from(sur,{autoAlpha:0,y:14,duration:.8,ease:'power3.out'},1.1);
    monterLignes(tl,1.2);
    finTexte(tl,1.7);
  },
  function(tl){ /* 5. Ouverture */
    tl.from(cadre,{autoAlpha:0,duration:.5,ease:'power1.out'},0)
      .fromTo(cadre,{clipPath:'inset(24% 30% 24% 30% round 20px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',duration:1.7,ease:'expo.inOut',clearProps:'clipPath'},.35)
      .from(image,{scale:1.25,duration:2.2,ease:'power3.inOut'},.2)
      .from(voile,{autoAlpha:0,duration:1},1.4)
      .from(sur,{autoAlpha:0,y:14,duration:.8,ease:'power3.out'},1.6);
    monterLignes(tl,1.7);
    finTexte(tl,2.2);
  },
  function(tl){ /* 6. Volets */
    tl.from(image,{scale:1.15,duration:2.4,ease:'power3.out'},0)
      .to(volets,{scaleY:0,duration:1.1,ease:'power4.inOut',stagger:{each:.08,from:'center'},transformOrigin:function(i){return i%2?'50% 100%':'50% 0%'}},.25)
      .from(voile,{autoAlpha:0,duration:1},.9)
      .from(sur,{autoAlpha:0,y:14,duration:.8,ease:'power3.out'},1.2);
    monterLignes(tl,1.3);
    finTexte(tl,1.8);
  },
  function(tl){ /* 7. Travelling */
    var blocs=[sur,h1,tarif,actions];
    tl.from(image,{autoAlpha:0,duration:.9,ease:'power1.out'},0)
      .fromTo(image,{scale:1.18,xPercent:-6},{scale:1,xPercent:0,duration:3,ease:'power2.out'},0)
      .from(voile,{autoAlpha:0,duration:1.2},.3)
      .fromTo(blocs,{clipPath:'inset(-20% 100% -20% 0%)'},{clipPath:'inset(-20% -5% -20% 0%)',duration:1.2,ease:'power3.inOut',stagger:.15,clearProps:'clipPath'},.8)
      .from(blocs,{x:-24,duration:1.4,ease:'power3.out',stagger:.15},.8)
      .from(tete,{autoAlpha:0,y:-12,duration:.8,ease:'power2.out'},1.6);
  },
  function(tl){ /* 8. Typographie d'abord */
    tl.from(sur,{autoAlpha:0,letterSpacing:'8px',duration:1.4,ease:'power3.out'},0);
    monterLignes(tl,.35,.16);
    tl.from(image,{autoAlpha:0,scale:1.06,duration:2,ease:'power2.inOut'},1.2)
      .from(voile,{autoAlpha:0,duration:1.6},1.2);
    finTexte(tl,1.9);
  },
  function(tl){ /* 9. Trait d'or */
    tl.fromTo(sur,{'--trait':0},{'--trait':1,duration:1.1,ease:'power3.inOut'},.2)
      .from(sur,{color:'rgba(207,174,118,0)',duration:.8,ease:'power1.out'},1.1);
    monterLignes(tl,1.3);
    tl.from(image,{autoAlpha:0,duration:2,ease:'power2.inOut'},1.5)
      .from(image,{scale:1.08,duration:2.6,ease:'power2.out'},1.5)
      .from(voile,{autoAlpha:0,duration:1.6},1.5);
    finTexte(tl,2);
  },
  function(tl){ /* 10. Signature */
    tl.from(marqueNom,{autoAlpha:0,y:20,duration:.9,ease:'power3.out'},.1)
      .from(marqueLieu,{autoAlpha:0,duration:.7},.4)
      .fromTo(marqueTrait,{scaleX:0},{scaleX:1,duration:1.1,ease:'power2.inOut'},.4)
      .to(marque,{yPercent:-100,duration:1.1,ease:'power4.inOut'},1.75)
      .set(marque,{display:'none'})
      .from(image,{scale:1.18,duration:2,ease:'power3.out'},1.85)
      .from(sur,{autoAlpha:0,y:14,duration:.8,ease:'power3.out'},2.3);
    monterLignes(tl,2.35);
    finTexte(tl,2.8);
  }
];

var ctx=null,courant=0,num=document.querySelector('[data-essai-num]'),nom=document.querySelector('[data-essai-nom]');
function jouer(n){
  if(ctx)ctx.revert();
  courant=(n+V.length)%V.length;
  for(var k=1;k<=V.length;k++)html.classList.toggle('entree-'+k,k===courant+1);
  if(lenis)lenis.scrollTo(0,{immediate:true,force:true});else window.scrollTo(0,0);
  ctx=gsap.context(function(){
    var tl=gsap.timeline();
    V[courant](tl);
    gsap.set([cadre,titre,tete],{visibility:'visible'});
  });
  num.textContent=String(courant+1).padStart(2,'0');nom.textContent=NOMS[courant];
  try{history.replaceState(null,'','?t='+(courant+1))}catch(e){}
}
document.querySelectorAll('[data-essai]').forEach(function(b){b.addEventListener('click',function(){
  var a=b.getAttribute('data-essai');jouer(a==='prec'?courant-1:a==='suiv'?courant+1:courant);
})});
var depart=parseInt(new URLSearchParams(location.search).get('t'),10);
depart=depart>=1&&depart<=V.length?depart-1:0;
/* On attend les polices (lignes du titre justes), sans jamais attendre plus d'une demi-seconde. */
var polices=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
var lance=false;function lancer(){if(lance)return;lance=true;jouer(depart)}
polices.then(lancer);setTimeout(lancer,500);
})();
`,
};
