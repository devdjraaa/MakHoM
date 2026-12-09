/*
 * Mouvement des propositions animées : GSAP + ScrollTrigger + Lenis, servis par le site.
 * - Mouvement réduit demandé : ni défilement doux ni animation, tout est visible.
 * - GSAP absent ou en erreur : la classe « anim » est retirée, la page reste entière et lisible.
 * - Scripts arrivés après le délai de secours (2,5 s, voir partiels.mjs) : la page reste sans animation.
 * - Aucune animation en boucle : tout est lié au défilement ou joué une fois.
 */
/** Fait apparaître des éléments une seule fois, à leur entrée dans l'écran. */
window.MakHomReveler = function (selecteur, options) {
  var o = Object.assign({ y: 28, duree: 0.9, decalage: 0.08, debut: 'top 88%' }, options || {});
  var gsap = window.gsap;
  var els = gsap.utils.toArray(selecteur);
  if (!els.length) return;
  gsap.set(els, { autoAlpha: 0, y: o.y });
  window.ScrollTrigger.batch(els, {
    start: o.debut,
    once: true,
    onEnter: function (lot) {
      gsap.to(lot, { autoAlpha: 1, y: 0, duration: o.duree, ease: 'power3.out', stagger: o.decalage, overwrite: true });
    },
  });
};

window.MakHomMouvement = function (init) {
  'use strict';
  var html = document.documentElement;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Scripts arrivés après le délai de secours de la page (connexion lente) : la page est déjà affichée
  // sans animation ; on la laisse ainsi plutôt que d'animer une mise en page qui n'est plus prévue pour.
  var tropTard = !html.classList.contains('anim');
  if (reduit || tropTard || !window.gsap || !window.ScrollTrigger) {
    html.classList.remove('anim');
    return;
  }
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  window.MakHomLenis = lenis; // la visionneuse de photos l'arrête pendant qu'elle est ouverte

  // Liens internes : défilement doux, puis le curseur clavier va à la section.
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var cible = document.querySelector(id);
      if (!cible) return;
      e.preventDefault();
      var focaliser = function () {
        if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
        cible.focus({ preventScroll: true });
      };
      if (lenis) lenis.scrollTo(cible, { offset: -16, onComplete: focaliser });
      else { cible.scrollIntoView(); focaliser(); }
    });
  });

  window.__mouvementPret = true;
  try {
    init(gsap, ScrollTrigger, lenis);
  } catch (erreur) {
    console.error(erreur);
    ScrollTrigger.getAll().forEach(function (t) { t.kill(true); });
    gsap.set('[data-a], [data-reveal]', { clearProps: 'transform,opacity,visibility,clipPath,filter' });
    html.classList.remove('anim');
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
};
