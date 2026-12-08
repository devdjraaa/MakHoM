/*
 * 02 « Arche » : luxe discret, ivoire, ardoise et teck.
 * Le défilement ouvre l'arche du premier écran jusqu'au plein cadre, puis chaque pièce apparaît dans son arche,
 * la photo glissant légèrement à l'intérieur.
 */
import { boutonQuestion, boutonReserver, entete, ligneTarif, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

const ROMAINS = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const salles = () => pieces
  .map((p, i) => `<article class="salle${i % 2 ? ' salle--inverse' : ''}" data-reveal>
    <figure class="salle-arche">${photo(p.photo, p.alt, { sizes: '(max-width: 860px) 92vw, 46vw', attrs: 'data-a' })}</figure>
    <div class="salle-texte"><p class="salle-num">${ROMAINS[i]}</p><h3>${p.nom}</h3><p>${p.texte}</p></div>
  </article>`)
  .join('');

export default {
  id: '02-arche',
  nom: 'Arche',
  resume: 'Luxe discret en ivoire, ardoise et teck. Une arche s’ouvre jusqu’au plein écran, chaque pièce a la sienne.',
  signature: 'Arche qui s’ouvre au défilement, photos en parallaxe',
  vignette: 'salon',
  anime: true,
  theme: '#f4efe7',
  titre: `${logement.type} à ${lieu} · ${logement.marque}`,
  description: `Appartement meublé à Zopah, Abomey-Calavi, pour ${logement.capacite} personnes au plus, avec cour, jardin et stationnement. ${prix} par jour.`,
  css: `
:root{--fond:#f4efe7;--surface:#fbf8f2;--texte:#22262b;--doux:#5d636b;--ligne:#ddd3c4;--accent:#475668;--accent-texte:#f8f4ec;--teck:#9c5f2c;--ardoise:#475668;--police-titre:'Newsreader',Georgia,serif;--police-texte:'Hanken Grotesk',system-ui,sans-serif;--rayon:12px}
h1,h2,h3,.resa-titre{font-family:var(--police-titre);font-weight:300;letter-spacing:-.015em;font-optical-sizing:auto}
h1 em,h2 em{font-style:italic;color:var(--teck)}
.surtitre{font-size:.8125rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--teck)}
.tete{position:fixed;inset:0 0 auto;z-index:30;display:flex;align-items:center;gap:32px;padding:14px var(--gouttiere);background:rgb(244 239 231/.86);backdrop-filter:blur(12px);border-bottom:1px solid rgb(34 38 43/.06)}
.tete-marque{font-family:var(--police-titre);font-size:1.6rem;font-style:italic;text-decoration:none;margin-right:auto;min-height:44px;display:flex;align-items:center}
.tete-nav{display:flex;gap:28px;font-size:.9375rem}
.tete-nav a{text-decoration:none;color:var(--doux);padding:12px 0}
.tete-nav a:hover{color:var(--texte)}
@media(max-width:980px){.tete-nav{display:none}}
@media(max-width:420px){.tete-action{padding:0 1em;font-size:.9375rem}}

/* Premier écran, sans animation : texte et arche côte à côte */
.porte-cadre{min-height:100vh;min-height:100svh;display:grid;grid-template-columns:1.05fr .95fr;align-items:end;gap:clamp(24px,5vw,80px);padding:120px var(--gouttiere) 0;max-width:1440px;margin:0 auto}
.porte-texte{padding-bottom:clamp(48px,10vh,112px)}
.porte-texte h1{font-size:clamp(3rem,6.4vw,6.4rem);line-height:.98;margin:22px 0 26px}
.tarif{color:var(--doux);font-size:1.0625rem}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.btn-secondaire{color:var(--texte)}
.porte-arche{position:relative;height:min(78svh,820px);border-radius:999px 999px 0 0;overflow:hidden}
.porte-arche img{width:100%;height:100%;object-fit:cover}
.porte-legende{display:none}
@media(max-width:860px){.porte-cadre{grid-template-columns:1fr;padding-top:110px}.porte-texte{padding-bottom:8px}.porte-arche{height:62svh;margin:0 4vw}}

/* Premier écran animé : l'arche couvre toute la scène et s'ouvre au défilement */
.anim .porte-cadre{position:relative;display:block;height:100vh;height:100svh;min-height:0;max-width:none;padding:0;overflow:hidden}
.anim .porte-arche{position:absolute;inset:0;height:auto;margin:0;border-radius:0;clip-path:inset(15% 7% 0% 55% round 19vw 19vw 0vw 0vw)}
.anim .porte-texte{position:absolute;z-index:2;left:var(--gouttiere);bottom:0;width:min(46vw,640px)}
.anim .porte-legende{display:block;position:absolute;z-index:2;left:var(--gouttiere);bottom:clamp(32px,7vh,72px);color:#fff;opacity:0}
.porte-legende h2{font-size:clamp(2.6rem,6vw,5.4rem);line-height:1}
.porte-legende p{font-size:1.0625rem;max-width:44ch;opacity:.92}
.anim .porte-arche::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgb(20 22 26/0) 45%,rgb(20 22 26/.72));opacity:var(--voile,0)}
@media(max-width:860px){.anim .porte-arche{clip-path:inset(56% 6% 0% 6% round 44vw 44vw 0vw 0vw)}.anim .porte-texte{top:96px;bottom:auto;width:auto;right:var(--gouttiere)}.anim .porte-texte h1{font-size:clamp(2.4rem,10vw,3.4rem);margin:14px 0 14px}.anim .porte-texte .actions{margin-top:18px}}

/* Pièces */
.bloc{max-width:var(--max);margin:0 auto;padding:clamp(96px,15vh,168px) var(--gouttiere)}
.bloc-tete{display:grid;gap:18px;margin-bottom:clamp(48px,8vh,88px);max-width:760px}
.bloc-tete--centre{margin-inline:auto;text-align:center;justify-items:center}
.bloc-tete h2{font-size:clamp(2.6rem,5.4vw,4.6rem);line-height:1}
.bloc-tete p:not(.surtitre){color:var(--doux);font-size:1.125rem;max-width:56ch}
.salles{display:grid;gap:clamp(72px,12vh,140px)}
.salle{display:grid;grid-template-columns:repeat(12,1fr);align-items:center;gap:24px}
.salle-arche{grid-column:1/7;aspect-ratio:4/5;border-radius:999px 999px 0 0;overflow:hidden;background:var(--surface)}
.salle-arche img{position:relative;top:-9%;width:100%;height:118%;object-fit:cover}
.salle-texte{grid-column:8/12}
.salle--inverse .salle-arche{grid-column:7/13;grid-row:1}
.salle--inverse .salle-texte{grid-column:2/6;grid-row:1}
.salle-num{font-family:var(--police-titre);font-style:italic;font-size:1.5rem;color:var(--teck)}
.salle h3{font-size:clamp(2.2rem,4vw,3.4rem);line-height:1;margin:8px 0 18px}
.salle-texte p:last-child{color:var(--doux);font-size:1.125rem;max-width:40ch}
@media(max-width:860px){.salle,.salle--inverse{grid-template-columns:1fr}.salle-arche,.salle--inverse .salle-arche,.salle-texte,.salle--inverse .salle-texte{grid-column:1;grid-row:auto}.salle-arche{aspect-ratio:4/4.6}}

/* L'essentiel, sur bande ardoise */
.bande{background:var(--ardoise);color:#f4efe7}
.bande .surtitre{color:#e7c79c}
.bande h2 em{color:#e7c79c}
.bande .bloc-tete p:not(.surtitre){color:rgb(244 239 231/.78)}
.essentiel{display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px}
.essentiel li{display:flex;gap:18px;padding:28px 0;border-top:1px solid rgb(244 239 231/.2)}
.essentiel .i{width:28px;height:28px;color:#e7c79c}
.essentiel h3{font-family:var(--police-texte);font-weight:600;font-size:1.0625rem;letter-spacing:0;margin-bottom:4px}
.essentiel p{color:rgb(244 239 231/.75);font-size:.9375rem}
@media(max-width:960px){.essentiel{grid-template-columns:1fr 1fr}}
@media(max-width:580px){.essentiel{grid-template-columns:1fr}}

/* Tarifs : une carte coiffée d'une arche */
.tarifs{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(40px,7vw,112px);align-items:center}
.prix{font-family:var(--police-titre);font-weight:300;font-size:clamp(3.2rem,9vw,7.6rem);line-height:.9;margin:20px 0 8px}
.prix-unite{color:var(--doux);font-size:1.125rem}
.tarif-points{display:grid;gap:14px;margin-top:36px}
.tarif-points li{display:flex;gap:12px}
.tarif-points .i{color:var(--teck);margin-top:4px}
.carte{background:var(--surface);border:1px solid var(--ligne);border-radius:260px 260px 20px 20px;padding:110px clamp(24px,3vw,44px) clamp(28px,3vw,44px);box-shadow:0 40px 80px -48px rgb(34 38 43/.35)}
.resa-titre{font-size:2.2rem;text-align:center}
@media(max-width:920px){.tarifs{grid-template-columns:1fr}.carte{border-radius:200px 200px 20px 20px;padding-top:90px}}
.conditions{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(24px,3vw,40px)}
.condition h3{font-size:1.75rem;line-height:1.05;margin-bottom:16px}
.condition ul{display:grid;gap:12px;padding:0;color:var(--doux);font-size:.9375rem}
.condition li{padding-top:12px;border-top:1px solid var(--ligne)}
@media(max-width:1040px){.conditions{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.conditions{grid-template-columns:1fr}}
.faq-zone{max-width:860px;margin:0 auto}
.final{text-align:center;padding-bottom:0}
.final .bloc-tete{margin-bottom:48px}
.final-arche{width:min(520px,84vw);aspect-ratio:4/5;margin:56px auto 0;border-radius:999px 999px 0 0;overflow:hidden}
.final-arche img{width:100%;height:100%;object-fit:cover}
.final .actions{justify-content:center}
.pied{max-width:var(--max);margin:0 auto;padding:64px var(--gouttiere) 96px;display:grid;grid-template-columns:1fr auto;gap:28px;align-items:end;border-top:1px solid var(--ligne)}
.pied-marque{font-family:var(--police-titre);font-style:italic;font-size:2.4rem;line-height:1;margin-bottom:10px}
.pied-haut p:not(.pied-marque){color:var(--doux)}
.pied-note{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.9375rem}
.pied-actions{display:flex;flex-wrap:wrap;gap:12px}
.pied-bas{grid-column:1/-1;color:var(--doux);font-size:.875rem}
@media(max-width:760px){.pied{grid-template-columns:1fr}}
`,
  corps: () => `
${entete()}
<main id="contenu">
  <section class="porte" id="accueil" aria-label="Accueil" data-accueil>
    <div class="porte-cadre">
      <div class="porte-texte" data-a>
        <p class="surtitre">${logement.quartier} · ${logement.ville}</p>
        <h1>Un appartement meublé <em>où la lumière entre largement.</em></h1>
        <p class="tarif">${ligneTarif()}</p>
        <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
      </div>
      <figure class="porte-arche" data-a>${photo('sejour', pieces[0].alt, { prioritaire: true })}</figure>
      <div class="porte-legende" aria-hidden="true"><h2>Le séjour</h2><p>${pieces[0].texte}</p></div>
    </div>
  </section>

  <section class="bloc" id="visite" aria-labelledby="t-visite">
    <div class="bloc-tete bloc-tete--centre" data-reveal><p class="surtitre">La visite</p><h2 id="t-visite">Six vues, <em>pièce par pièce.</em></h2></div>
    <div class="salles">${salles()}</div>
  </section>

  <section class="bande" id="essentiel" aria-labelledby="t-essentiel">
    <div class="bloc">
      <div class="bloc-tete" data-reveal><p class="surtitre">L’essentiel</p><h2 id="t-essentiel">Jusqu’à six, <em>avec cour et jardin.</em></h2><p>Le logement est loué meublé, avec ses équipements et accessoires.</p></div>
      <div data-reveal>${listeEssentiel()}</div>
    </div>
  </section>

  <section class="bloc" id="reserver" aria-labelledby="t-reserver">
    <div class="tarifs">
      <div data-reveal>
        <p class="surtitre">Tarifs et réservation</p>
        <h2 id="t-reserver" class="prix">${prix.replace(' FCFA', ' FCFA')}</h2>
        <p class="prix-unite">par jour, ${logement.capacite} personnes au plus</p>
        ${listeTarif()}
      </div>
      <div class="carte" data-reveal>${reservation()}</div>
    </div>
  </section>

  <section class="bloc" id="conditions" aria-labelledby="t-conditions">
    <div class="bloc-tete" data-reveal><p class="surtitre">Conditions</p><h2 id="t-conditions">Tout est dit <em>avant l’arrivée.</em></h2></div>
    <div data-reveal>${listeConditions()}</div>
  </section>

  <section class="bloc" id="questions" aria-labelledby="t-questions">
    <div class="faq-zone">
      <div class="bloc-tete bloc-tete--centre" data-reveal><p class="surtitre">Questions</p><h2 id="t-questions">Avant de <em>réserver.</em></h2></div>
      <div data-reveal>${listeFaq()}</div>
    </div>
  </section>

  <section class="bloc final" aria-labelledby="t-final">
    <div class="bloc-tete bloc-tete--centre" data-reveal>
      <p class="surtitre">${lieu}</p>
      <h2 id="t-final">Vos dates, <em>en un message.</em></h2>
      <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
    </div>
    <figure class="final-arche" data-reveal>${photo('chambre', '', { sizes: '520px' })}</figure>
  </section>
</main>
${piedDePage()}
`,
  script: `
var mm=gsap.matchMedia();
mm.add({large:'(min-width: 861px)',etroit:'(max-width: 860px)'},function(ctx){
  // Sur mobile, l'arche commence sous le texte d'accueil, quelle que soit la hauteur de l'écran.
  var debut=function(){
    if(ctx.conditions.large)return 'inset(15% 7% 0% 55% round 19vw 19vw 0vw 0vw)';
    var c=document.querySelector('.porte-cadre'),t=document.querySelector('.porte-texte');
    var haut=Math.min(68,Math.max(40,(t.offsetTop+t.offsetHeight+24)/c.clientHeight*100));
    return 'inset('+haut.toFixed(1)+'% 6% 0% 6% round 44vw 44vw 0vw 0vw)';
  };
  var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.porte-cadre',start:'top top',end:'+=150%',pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true}});
  tl.fromTo('.porte-arche',{clipPath:debut},{clipPath:'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)',duration:1},0)
    .fromTo('.porte-arche img',{scale:1.18},{scale:1,duration:1},0)
    .to('.porte-texte',{autoAlpha:0,y:-60,duration:.45},0)
    .fromTo('.porte-arche',{'--voile':0},{'--voile':1,duration:.3},.55)
    .fromTo('.porte-legende',{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.3},.75)
    .to({},{duration:.25});
});
gsap.from('.porte-texte > *',{autoAlpha:0,y:28,duration:1.1,ease:'power3.out',stagger:.09,delay:.1});
gsap.utils.toArray('.salle-arche img').forEach(function(img){
  gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:img.parentNode,start:'top bottom',end:'bottom top',scrub:true}});
});
MakHomReveler('[data-reveal]');
`,
};
