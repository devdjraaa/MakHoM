/*
 * 05 « Pagne » : franc et chaleureux, dans les couleurs des coussins du salon.
 * Les trois lignes du titre glissent en sens opposés au défilement ; les pièces arrivent en cartes de couleur
 * qui s'empilent, la précédente reculant sous la suivante.
 */
import { boutonQuestion, boutonReserver, entete, listeConditions, listeEssentiel, listeFaq, listeTarif, logement, photo, piedDePage, pieces, prix, reservation, lieu } from '../partiels.mjs';

// Couleurs des cartes, chacune avec un texte au contraste AA.
const TEINTES = [
  ['#b9421a', '#fff8ef'],
  ['#47566b', '#fff8ef'],
  ['#e9a633', '#1d130e'],
  ['#a3271c', '#fff8ef'],
  ['#2f5d46', '#fff8ef'],
  ['#1d130e', '#fff8ef'],
];

const feuilles = () => pieces
  .map((p, i) => {
    const [fond, texte] = TEINTES[i];
    return `<li class="feuille" style="--i:${i};--c:${fond};--t:${texte}">
      <div class="feuille-texte"><p class="feuille-num">${String(i + 1).padStart(2, '0')}</p><h3>${p.nom}</h3><p>${p.texte}</p></div>
      <figure class="feuille-photo">${photo(p.photo, p.alt, { sizes: '(max-width: 860px) 88vw, 56vw' })}</figure>
    </li>`;
  })
  .join('');

export default {
  id: '05-pagne',
  nom: 'Pagne',
  resume: 'Franc et chaleureux, aux couleurs des coussins en pagne. Titre géant qui glisse, cartes de couleur qui s’empilent.',
  signature: 'Cartes empilées et titre qui glisse au défilement',
  vignette: 'salon',
  anime: true,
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

.haut{padding:110px var(--gouttiere) clamp(48px,8vh,96px);overflow:hidden}
.haut-tete{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:clamp(24px,4vh,48px)}
.cri{display:grid;font-size:clamp(2.4rem,9.2vw,10rem);line-height:.86;letter-spacing:-.03em}
.l{display:block;white-space:nowrap}
.l2{justify-self:end;color:var(--orange)}
.haut-bas{display:grid;grid-template-columns:7fr 5fr;gap:clamp(24px,4vw,56px);align-items:start;margin-top:clamp(28px,5vh,56px)}
.haut-bas > *{min-width:0}
.haut-photo{border-radius:28px;overflow:hidden;aspect-ratio:16/10}
.haut-photo img{width:100%;height:100%;object-fit:cover}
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
.pile{list-style:none;margin:0;padding:0;display:grid;gap:5vh}
.feuille{position:sticky;top:calc(96px + var(--i)*14px);display:grid;grid-template-columns:5fr 7fr;gap:clamp(20px,3vw,40px);align-items:stretch;min-height:min(72vh,640px);padding:clamp(20px,3vw,36px);border-radius:28px;background:var(--c);color:var(--t);transform-origin:50% 0;overflow:hidden}
.feuille::after{content:'';position:absolute;inset:0;background:#000;opacity:var(--ombre,0);pointer-events:none;border-radius:inherit}
.feuille-texte{display:flex;flex-direction:column;justify-content:space-between;gap:24px;padding:8px}
.feuille-num{font-weight:900;font-stretch:125%;font-size:clamp(3rem,6vw,5rem);line-height:.9}
.feuille h3{font-size:clamp(2rem,3.6vw,3.4rem);line-height:.92}
.feuille-texte p:last-child{font-size:1.125rem;line-height:1.5;max-width:34ch}
.feuille-photo{border-radius:18px;overflow:hidden;min-height:280px}
.feuille-photo img{width:100%;height:100%;object-fit:cover}
@media(max-width:860px){.feuille{grid-template-columns:1fr;top:calc(84px + var(--i)*10px);min-height:0}.feuille-photo{aspect-ratio:4/3;min-height:0}}

.essentiel{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.essentiel li{display:flex;gap:16px;padding:24px;border:1.5px solid var(--texte);border-radius:22px;background:var(--surface)}
.essentiel .i{width:28px;height:28px;color:var(--orange-fonce)}
.essentiel h3{font-size:1.0625rem;font-weight:800;font-stretch:100%;text-transform:none;letter-spacing:0;margin-bottom:4px}
.essentiel p{color:var(--doux);font-size:.9375rem}
@media(max-width:960px){.essentiel{grid-template-columns:1fr 1fr}}
@media(max-width:580px){.essentiel{grid-template-columns:1fr}}

.sombre{--fond:#1d130e;--texte:#fbf3e7;--doux:#cbb9a6;--ligne:rgba(251,243,231,.16);--accent:#e9a633;--accent-texte:#1d130e;background:var(--fond);color:var(--texte)}
.sombre .zone-tete h2 span{color:var(--ocre)}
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
      <figure class="haut-photo">${photo('salon', pieces[1].alt, { prioritaire: true, sizes: '(max-width: 860px) 92vw, 56vw', attrs: 'data-a' })}</figure>
      <div>
        <p class="haut-phrase">Un appartement meublé à ${logement.quartier}, avec une place pour la voiture dans la cour.</p>
        <p class="tarif">${prix} par jour · électricité selon compteur</p>
        <div class="actions">${boutonReserver()}${boutonQuestion()}</div>
      </div>
    </div>
  </section>

  <section class="chiffres" aria-label="En bref">
    <ul role="list">
      <li data-reveal><strong>${prix.replace(/ FCFA/, '')}</strong><span>FCFA par jour</span></li>
      <li data-reveal><strong>${logement.capacite}</strong><span>personnes au plus</span></li>
      <li data-reveal><strong>${logement.vehicules}</strong><span>véhicule dans la cour</span></li>
      <li data-reveal><strong>${logement.annulationJours}&nbsp;j</strong><span>pour annuler gratuitement avant l’arrivée</span></li>
    </ul>
  </section>

  <section class="zone" id="visite" aria-labelledby="t-visite">
    <div class="zone-tete" data-reveal><h2 id="t-visite">La visite</h2><p>Six vues de l’appartement, du séjour à la salle de bain.</p></div>
    <ol class="pile" role="list">${feuilles()}</ol>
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
          <p class="prix">${prix.replace(/ FCFA/, '')}<small>FCFA par jour, ${logement.capacite} personnes au plus</small></p>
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
`,
  script: `
gsap.from('.cri .l',{yPercent:60,autoAlpha:0,duration:1.1,ease:'power4.out',stagger:.1,delay:.05});
var decalages=[-7,6,-4];
gsap.utils.toArray('.cri .l').forEach(function(l,i){gsap.to(l,{xPercent:decalages[i],ease:'none',scrollTrigger:{trigger:'.haut',start:'top top',end:'bottom top',scrub:true}});});
gsap.fromTo('.haut-photo img',{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:'.haut-photo',start:'top bottom',end:'bottom top',scrub:true}});
var feuilles=gsap.utils.toArray('.feuille');
feuilles.forEach(function(f,i){var suivante=feuilles[i+1];if(!suivante)return;
  gsap.to(f,{scale:.92,'--ombre':.4,ease:'none',scrollTrigger:{trigger:suivante,start:'top bottom',end:function(){return 'top '+(96+(i+1)*14)+'px'},scrub:true,invalidateOnRefresh:true}});});
MakHomReveler('[data-reveal]');
`,
};
