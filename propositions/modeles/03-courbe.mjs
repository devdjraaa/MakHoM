/*
 * 03 « Courbe » : ardoise sombre, typographie géante.
 * Les photos forment un mur incurvé en 3D, vu de l'intérieur ; le défilement le fait tourner pièce après pièce.
 * Sans animation : une grille de photos légendées.
 */
import { boutonQuestion, boutonReserver, entete, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

const cartes = () => pieces
  .map((p, i) => `<li class="carte" style="--i:${i}">
    <figure>
      ${photo(p.photo, p.alt, { sizes: '(max-width: 700px) 80vw, 760px', impatient: true })}
      <figcaption><span class="mono">${String(i + 1).padStart(2, '0')}</span><span class="carte-nom">${p.nom}</span><span class="carte-texte">${p.texte}</span></figcaption>
    </figure>
  </li>`)
  .join('');

export default {
  id: '03-courbe',
  nom: 'Courbe',
  resume: 'Ardoise sombre et typographie géante. Les photos forment un mur incurvé en 3D qui tourne au défilement.',
  signature: 'Galerie courbe en 3D, pilotée par le défilement',
  vignette: 'cuisine',
  anime: true,
  theme: '#12171e',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Appartement meublé à Zopah, Abomey-Calavi : ${logement.capacite} personnes au plus, cour, jardin, stationnement. ${prix} par jour, électricité selon compteur.`,
  css: `
:root{--fond:#12171e;--surface:#1a212a;--texte:#eef1f4;--doux:#9ba7b4;--ligne:rgba(238,241,244,.12);--accent:#e6ab5f;--accent-texte:#12171e;--pagne:#e86a33;--erreur:#ff8f7a;--police-titre:'Syne',system-ui,sans-serif;--police-texte:'Geist',system-ui,sans-serif;--mono:'Geist Mono',ui-monospace,monospace;--rayon:10px}
.mono{font-family:var(--mono);font-size:.8125rem;letter-spacing:.06em;text-transform:uppercase;color:var(--doux)}
h1,h2,h3,.resa-titre{font-family:var(--police-titre);font-weight:700;letter-spacing:-.02em}
.btn{border-radius:8px}
.btn-secondaire{color:var(--texte);border-color:var(--ligne)}
.tete{position:fixed;inset:0 0 auto;z-index:30;display:flex;align-items:center;gap:32px;padding:14px var(--gouttiere);background:rgb(18 23 30/.78);backdrop-filter:blur(12px);border-bottom:1px solid var(--ligne)}
.tete-marque{font-family:var(--police-titre);font-weight:800;font-size:1.375rem;letter-spacing:-.02em;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:28px;font-family:var(--mono);font-size:.8125rem;text-transform:uppercase;letter-spacing:.06em}
.tete-nav a{text-decoration:none;color:var(--doux);padding:12px 0}
.tete-nav a:hover{color:var(--texte)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

.une{min-height:92vh;min-height:92svh;display:grid;grid-template-rows:auto 1fr auto;padding:96px var(--gouttiere) 40px;overflow:hidden}
.une-haut{display:flex;justify-content:space-between;gap:16px;padding-top:24px;border-top:1px solid var(--ligne)}
.geant{align-self:center;font-weight:800;font-size:clamp(3.4rem,15.6vw,17rem);line-height:.8;letter-spacing:-.05em;text-transform:uppercase;margin:3vh 0;white-space:nowrap}
.geant-mot{display:inline-block}
.une-bas{display:grid;grid-template-columns:1fr auto;gap:32px;align-items:end}
.une-phrase{font-size:clamp(1.25rem,2.2vw,1.75rem);line-height:1.3;max-width:28ch}
.tarif{margin-bottom:16px;color:var(--texte)}
.actions{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:760px){.une-bas{grid-template-columns:1fr}.une-haut p:last-child{display:none}}

/* La galerie, sans animation */
.courbe-cadre{padding:96px var(--gouttiere)}
.courbe-tete{display:flex;justify-content:space-between;gap:16px;padding-bottom:20px;margin-bottom:32px;border-bottom:1px solid var(--ligne)}
.courbe-tete h2{font-family:var(--mono);font-weight:400;letter-spacing:.06em}
.anneau{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:48px 24px}
.carte img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:var(--rayon)}
.carte figcaption{display:grid;gap:4px;margin-top:14px}
.carte-nom{font-family:var(--police-titre);font-weight:700;font-size:1.75rem;letter-spacing:-.02em}
.carte-texte{color:var(--doux);font-size:.9375rem;max-width:46ch}
.courbe-compteur{display:none}
@media(max-width:700px){.anneau{grid-template-columns:1fr}}

/* La galerie animée : mur incurvé vu de l'intérieur */
.anim .courbe-cadre{position:relative;height:100vh;height:100svh;display:grid;grid-template-rows:auto 1fr;padding:88px var(--gouttiere) 24px;overflow:hidden}
.anim .courbe-tete{margin-bottom:0}
.anim .courbe-compteur{display:block;color:var(--texte)}
.anim .courbe-scene{position:relative;perspective:var(--P,2400px);perspective-origin:50% 42%}
.anim .anneau{display:block;position:absolute;left:50%;top:42%;width:var(--w,700px);height:calc(var(--w,700px)*.66);transform-style:preserve-3d;transform:translate(-50%,-50%) translateZ(var(--R,1200px)) rotateY(var(--rot,0deg))}
.anim .carte{position:absolute;inset:0;transform:rotateY(calc(var(--i)*-36deg)) translateZ(calc(var(--R,1200px)*-1));backface-visibility:hidden;will-change:opacity}
.anim .carte figure{height:100%}
.anim .carte img{height:100%;aspect-ratio:auto;border-radius:12px}
.anim .carte figcaption{position:absolute;left:0;right:0;top:calc(100% + 18px);opacity:0;transition:opacity .4s ease}
.anim .carte.devant figcaption{opacity:1}

.bloc{max-width:var(--max);margin:0 auto;padding:clamp(96px,15vh,160px) var(--gouttiere)}
.bloc-tete{display:grid;gap:16px;margin-bottom:clamp(40px,6vh,64px);max-width:820px}
.bloc-tete h2{font-size:clamp(2.4rem,5.4vw,4.6rem);line-height:.98}
.bloc-tete h2 span{color:var(--accent)}
.essentiel{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--ligne)}
.essentiel li{display:flex;gap:18px;padding:24px 24px 24px 0;border-bottom:1px solid var(--ligne)}
.essentiel .i{width:26px;height:26px;color:var(--accent)}
.essentiel h3{font-family:var(--police-texte);font-weight:500;font-size:1.0625rem;letter-spacing:0;margin-bottom:2px}
.essentiel p{color:var(--doux);font-size:.9375rem}
@media(max-width:640px){.essentiel{grid-template-columns:1fr}}
.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,7vw,112px);align-items:start}
.tarifs > *{min-width:0}
.prix{font-family:var(--police-titre);font-weight:800;font-size:clamp(3.4rem,8.4vw,7.4rem);line-height:.85;letter-spacing:-.05em;margin:18px 0 10px}
.tarif-points{display:grid;gap:12px;margin-top:36px}
.tarif-points li{display:flex;gap:12px;color:rgb(238 241 244/.86)}
.tarif-points .i{color:var(--accent);margin-top:4px}
.carte-resa{background:var(--surface);border:1px solid var(--ligne);border-radius:16px;padding:clamp(24px,3vw,40px)}
.resa-titre{font-size:1.75rem}
.resa-champ input,.resa-champ select{background:var(--fond);color:var(--texte);color-scheme:dark;border-radius:8px}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.condition{background:var(--surface);border:1px solid var(--ligne);border-radius:14px;padding:24px}
.condition h3{font-size:1.25rem;margin-bottom:14px}
.condition ul{display:grid;gap:10px;padding:0;color:var(--doux);font-size:.9375rem}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-zone{display:grid;grid-template-columns:minmax(0,380px) 1fr;gap:clamp(32px,6vw,96px)}
@media(max-width:900px){.faq-zone{grid-template-columns:1fr}}
.final{padding:clamp(96px,15vh,160px) var(--gouttiere) 0;overflow:hidden}
.final h2{font-size:clamp(2.6rem,7vw,6.4rem);line-height:.95;max-width:14ch;margin:16px 0 32px}
.final-mot{display:block;margin-top:clamp(48px,8vh,96px);font-family:var(--police-titre);font-weight:800;font-size:clamp(3.4rem,15.6vw,17rem);line-height:.78;letter-spacing:-.05em;text-transform:uppercase;color:transparent;-webkit-text-stroke:1px rgb(238 241 244/.28);white-space:nowrap}
.pied{max-width:var(--max);margin:0 auto;padding:56px var(--gouttiere) 96px;display:grid;grid-template-columns:1fr auto;gap:28px;align-items:end;border-top:1px solid var(--ligne)}
.pied-marque{font-family:var(--police-titre);font-weight:800;font-size:2rem;letter-spacing:-.03em;margin-bottom:8px}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{grid-column:1/-1;font-family:var(--mono);font-size:.8125rem;color:var(--doux)}
@media(max-width:760px){.pied{grid-template-columns:1fr}}
`,
  corps: () => `
${entete()}
<main id="contenu">
  <section class="une" id="accueil" aria-label="Accueil" data-accueil>
    <div class="une-haut"><p class="mono">Appartement meublé — ${logement.ville}, ${logement.pays}</p><p class="mono">${logement.capacite} personnes au plus</p></div>
    <h1 class="geant"><span class="visuellement-cache">Appartement meublé à </span><span class="geant-mot" data-a>${logement.quartier}</span></h1>
    <div class="une-bas">
      <p class="une-phrase">Un appartement meublé pour six, avec cour, jardin et une place pour la voiture.</p>
      <div><p class="mono tarif">${prix} / jour · électricité selon compteur</p><div class="actions">${boutonReserver()}${boutonQuestion()}</div></div>
    </div>
  </section>

  <section class="courbe" id="visite" aria-labelledby="t-visite">
    <div class="courbe-cadre">
      <div class="courbe-tete"><h2 id="t-visite" class="mono">La visite · ${pieces.length} vues</h2><p class="mono courbe-compteur" aria-hidden="true"><span data-compteur>01</span> / ${String(pieces.length).padStart(2, '0')}</p></div>
      <div class="courbe-scene"><ol class="anneau" role="list">${cartes()}</ol></div>
    </div>
  </section>

  <section class="bloc" id="essentiel" aria-labelledby="t-essentiel">
    <div class="bloc-tete" data-reveal><p class="mono">Fiche du logement</p><h2 id="t-essentiel">Jusqu’à six, <span>avec cour et jardin.</span></h2></div>
    <div data-reveal>${listeEssentiel()}</div>
  </section>

  <section class="bloc" id="reserver" aria-labelledby="t-reserver">
    <div class="tarifs">
      <div data-reveal>
        <p class="mono">Tarifs et réservation</p>
        <h2 id="t-reserver" class="prix">${prix.replace(/ FCFA/, '')}</h2>
        <p class="mono">FCFA par jour · ${logement.capacite} personnes au plus</p>
        ${listeTarif()}
      </div>
      <div class="carte-resa" data-reveal>${reservation()}</div>
    </div>
  </section>

  <section class="bloc" id="conditions" aria-labelledby="t-conditions">
    <div class="bloc-tete" data-reveal><p class="mono">Conditions</p><h2 id="t-conditions">Clair, <span>avant d’arriver.</span></h2></div>
    <div data-reveal>${listeConditions()}</div>
  </section>

  <section class="bloc" id="questions" aria-labelledby="t-questions">
    <div class="faq-zone">
      <div class="bloc-tete" data-reveal><p class="mono">Questions</p><h2 id="t-questions">Avant de <span>réserver.</span></h2></div>
      <div data-reveal>${listeFaq()}</div>
    </div>
  </section>

  <section class="final" aria-labelledby="t-final">
    <div data-reveal>
      <p class="mono">${lieu}</p>
      <h2 id="t-final">Vos dates, en un message.</h2>
      <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    </div>
    <span class="final-mot" aria-hidden="true">${logement.quartier}</span>
  </section>
</main>
${piedDePage()}
`,
  script: `
var anneau=document.querySelector('.anneau'),scene=document.querySelector('.courbe-scene'),cartes=gsap.utils.toArray('.carte'),compteur=document.querySelector('[data-compteur]');
var n=cartes.length,PAS=36,etat={rot:0};
function mesurer(){var l=window.innerWidth,h=window.innerHeight;var w=Math.min(l*(l<700?.8:.52),760,(h-260)/.66/1.05);var R=1.06*w/(2*Math.sin(PAS/2*Math.PI/180));anneau.style.setProperty('--w',w+'px');anneau.style.setProperty('--R',R+'px');scene.style.setProperty('--P',(R*1.9)+'px');}
function rendre(){anneau.style.setProperty('--rot',etat.rot+'deg');var k=Math.max(0,Math.min(n-1,Math.round(etat.rot/PAS)));
  cartes.forEach(function(c,i){var a=Math.abs(etat.rot-i*PAS);c.style.opacity=a>80?0:Math.max(0,1-a/120);c.style.visibility=a>80?'hidden':'visible';c.classList.toggle('devant',a<9)});
  compteur.textContent=String(k+1).padStart(2,'0');}
mesurer();rendre();
ScrollTrigger.addEventListener('refreshInit',mesurer);
// L'anneau tourne d'une photo à la suivante puis marque une pause : chaque pièce reste lisible un instant, de face.
var tour=gsap.timeline({scrollTrigger:{trigger:'.courbe-cadre',start:'top top',end:function(){return '+='+window.innerHeight*(n-1)*.9},pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});
tour.to({},{duration:.25});
for(var j=1;j<n;j++){tour.to(etat,{rot:j*PAS,duration:1,ease:'power1.inOut',onUpdate:rendre}).to({},{duration:.45});}
gsap.fromTo('.geant-mot',{xPercent:0},{xPercent:-9,ease:'none',scrollTrigger:{trigger:'.une',start:'top top',end:'bottom top',scrub:true}});
gsap.from('.geant-mot',{yPercent:40,autoAlpha:0,duration:1.2,ease:'power4.out',delay:.1});
gsap.fromTo('.final-mot',{xPercent:8},{xPercent:-4,ease:'none',scrollTrigger:{trigger:'.final',start:'top bottom',end:'bottom bottom',scrub:true}});
MakHomReveler('[data-reveal]');
`,
};
