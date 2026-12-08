/*
 * Photos en grand. Un lien [data-zoom="<photo>"] ouvre la photo au premier plan, dans la galerie de la page (#galerie).
 * - La photo est toujours montrée entière, jamais recadrée, aussi grande que l'écran le permet.
 * - Elle grandit depuis sa vignette et y retourne à la fermeture. Mouvement réduit : apparition simple.
 * - Clavier : flèches gauche et droite, Échap pour fermer. Tactile : glisser vers la gauche ou la droite.
 * - Sans JavaScript, ou sans <dialog>, le lien ouvre simplement l'image.
 */
(function () {
  'use strict';
  var donnees = document.getElementById('galerie');
  var liens = Array.prototype.slice.call(document.querySelectorAll('a[data-zoom]'));
  if (!donnees || !liens.length || typeof window.HTMLDialogElement !== 'function') return;

  var photos = JSON.parse(donnees.textContent);
  var html = document.documentElement;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
  var COURBE = 'cubic-bezier(.2,.75,.15,1)';
  var charges = {}; // photo -> meilleure image déjà chargée
  var courant = 0;
  var depart = null; // lien qui a ouvert la visionneuse
  var indexDepart = -1;
  var fermeture = false;

  var icone = function (n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var d = document.createElement('dialog');
  d.className = 'zoom';
  d.setAttribute('aria-labelledby', 'zoom-titre');
  d.innerHTML =
    '<div class="zoom-fond" data-fermer></div>' +
    '<div class="zoom-barre"><p class="zoom-compteur"></p>' +
    '<button type="button" class="zoom-bouton" data-fermer aria-label="Fermer">' + icone('fermer') + '</button></div>' +
    '<figure class="zoom-scene"><img class="zoom-image" alt="" decoding="async" draggable="false">' +
    '<figcaption class="zoom-legende" aria-live="polite"><span class="zoom-titre" id="zoom-titre"></span><span class="zoom-texte"></span></figcaption></figure>' +
    '<button type="button" class="zoom-bouton zoom-nav zoom-prec" data-pas="-1" aria-label="Photo précédente">' + icone('precedent') + '</button>' +
    '<button type="button" class="zoom-bouton zoom-nav zoom-suiv" data-pas="1" aria-label="Photo suivante">' + icone('suivant') + '</button>';
  document.body.appendChild(d);

  var q = function (s) { return d.querySelector(s); };
  var fond = q('.zoom-fond');
  var scene = q('.zoom-scene');
  var img = q('.zoom-image');
  var legende = q('.zoom-legende');
  var habillage = Array.prototype.slice.call(d.querySelectorAll('.zoom-barre, .zoom-legende, .zoom-nav'));

  function animer(el, images, options) {
    return el.animate && !reduit.matches ? el.animate(images, options) : null;
  }
  function apres(anims) {
    return Promise.all(anims.filter(Boolean).map(function (a) { return a.finished; }));
  }
  function indexDe(nom) {
    for (var i = 0; i < photos.length; i++) if (photos[i].nom === nom) return i;
    return -1;
  }
  function vignetteDe(lien) { return lien && lien.querySelector('img'); }
  // Déplacement qui ramène l'image affichée (b) sur la vignette (a).
  function versRect(a, b) {
    return 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + a.width / b.width + ',' + a.height / b.height + ')';
  }

  // Taille d'affichage : la photo entière, la plus grande possible, sans dépasser sa taille réelle.
  function placer() {
    var p = photos[courant];
    var s = getComputedStyle(scene);
    var l = scene.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
    var h = scene.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) - legende.offsetHeight - (parseFloat(s.rowGap) || 0);
    var e = Math.max(0.1, Math.min(l / p.largeur, h / p.hauteur, 1));
    img.style.width = Math.round(p.largeur * e) + 'px';
    img.style.height = Math.round(p.hauteur * e) + 'px';
  }

  // Charge la version adaptée à la taille affichée, puis la met à la place de l'aperçu.
  function charger(i) {
    var p = photos[(i + photos.length) % photos.length];
    if (charges[p.nom]) return;
    var im = new Image();
    im.decoding = 'async';
    im.sizes = img.style.width || '100vw';
    im.srcset = p.srcset;
    im.onload = function () {
      charges[p.nom] = im.currentSrc || im.src;
      if (photos[courant] === p) img.src = charges[p.nom];
    };
  }

  function remplir(i) {
    var p = photos[i];
    courant = i;
    // Aperçu immédiat : l'image déjà chargée dans la page, sinon le grand fichier.
    var vignette = document.querySelector('a[data-zoom="' + p.nom + '"] img');
    img.src = charges[p.nom] || (vignette && vignette.currentSrc) || p.src;
    img.alt = p.alt;
    q('.zoom-titre').textContent = p.titre;
    q('.zoom-texte').textContent = p.texte;
    q('.zoom-compteur').textContent = (i + 1) + ' / ' + photos.length;
    placer();
    charger(i);
    setTimeout(function () { charger(i + 1); charger(i - 1); }, 400);
  }

  function ouvrir(i, lien) {
    depart = lien;
    indexDepart = i;
    fermeture = false;
    html.classList.add('zoom-ouvert');
    if (window.MakHomLenis) window.MakHomLenis.stop();
    d.showModal();
    remplir(i);
    var vignette = vignetteDe(lien);
    var a = vignette && vignette.getBoundingClientRect();
    if (a && a.width && !reduit.matches) {
      animer(img, [{ transformOrigin: '0 0', transform: versRect(a, img.getBoundingClientRect()) }, { transformOrigin: '0 0', transform: 'none' }], { duration: 520, easing: COURBE });
      vignette.style.visibility = 'hidden'; // la photo sort de sa vignette
    }
    animer(fond, [{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: 'ease-out' });
    habillage.forEach(function (el) {
      animer(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 240, easing: 'ease-out', fill: 'backwards' });
    });
  }

  function fermer() {
    if (fermeture || !d.open) return;
    fermeture = true;
    var anims = [];
    // Retour dans la vignette si l'on regarde encore la photo ouverte, sinon simple fondu.
    var vignette = courant === indexDepart ? vignetteDe(depart) : null;
    var a = vignette && vignette.getBoundingClientRect();
    if (a && a.width) {
      anims.push(animer(img, [{ transformOrigin: '0 0', transform: 'none' }, { transformOrigin: '0 0', transform: versRect(a, img.getBoundingClientRect()) }], { duration: 420, easing: COURBE, fill: 'forwards' }));
    } else {
      anims.push(animer(img, [{ opacity: 1 }, { opacity: 0, transform: 'scale(.96)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }));
    }
    anims.push(animer(fond, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease-in-out', fill: 'forwards' }));
    habillage.forEach(function (el) {
      anims.push(animer(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }));
    });
    var finir = function () { if (d.open) d.close(); };
    apres(anims).then(finir, finir);
  }

  function aller(pas) {
    if (fermeture) return;
    remplir((courant + pas + photos.length) % photos.length);
    animer(img, [{ opacity: 0, transform: 'translateX(' + 32 * pas + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: COURBE });
  }

  // Nettoyage commun, quelle que soit la façon dont la visionneuse se ferme.
  d.addEventListener('close', function () {
    fermeture = false;
    [img, fond].concat(habillage).forEach(function (el) {
      if (el.getAnimations) el.getAnimations().forEach(function (an) { an.cancel(); });
    });
    liens.forEach(function (l) { var v = vignetteDe(l); if (v) v.style.visibility = ''; });
    html.classList.remove('zoom-ouvert');
    if (window.MakHomLenis) window.MakHomLenis.start();
    if (depart) depart.focus({ preventScroll: true });
  });
  // Échap : fermeture animée plutôt qu'immédiate.
  d.addEventListener('cancel', function (e) { e.preventDefault(); fermer(); });

  var CIBLES = '[data-fermer], [data-pas]';
  function activer(cible) {
    if (cible.hasAttribute('data-fermer')) fermer();
    else aller(Number(cible.getAttribute('data-pas')));
  }
  // Souris et clavier (Entrée, Espace sur les boutons).
  d.addEventListener('click', function (e) {
    if (Date.now() - dernierToucher < 800) return; // déjà traité au doigt
    var cible = e.target.closest(CIBLES);
    if (cible) activer(cible);
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); aller(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); aller(-1); }
  });

  // Au doigt : glisser change de photo ; un simple toucher agit tout de suite, car juste après un glissement
  // le navigateur peut ne pas envoyer de clic. Le clic qui suivrait est alors annulé.
  var x0 = null;
  var y0 = 0;
  var cibleTouchee = null;
  var dernierToucher = 0;
  var annulerClic = false;
  d.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    x0 = e.clientX;
    y0 = e.clientY;
    cibleTouchee = e.target.closest(CIBLES);
  });
  d.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0;
    var dy = e.clientY - y0;
    var cible = cibleTouchee;
    x0 = null;
    cibleTouchee = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      dernierToucher = Date.now();
      annulerClic = true;
      aller(dx < 0 ? 1 : -1);
    } else if (cible && Math.abs(dx) < 12 && Math.abs(dy) < 12 && cible === e.target.closest(CIBLES)) {
      dernierToucher = Date.now();
      annulerClic = true;
      activer(cible);
    }
  });
  d.addEventListener('pointercancel', function () { x0 = null; cibleTouchee = null; });
  d.addEventListener('touchend', function (e) {
    if (annulerClic) { annulerClic = false; if (e.cancelable) e.preventDefault(); }
  }, { passive: false });

  window.addEventListener('resize', function () { if (d.open) placer(); });

  liens.forEach(function (lien) {
    lien.addEventListener('click', function (e) {
      // Ctrl/Cmd-clic, clic du milieu : ouvrir l'image dans un onglet reste possible.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var i = indexDe(lien.getAttribute('data-zoom'));
      if (i < 0) return;
      e.preventDefault();
      ouvrir(i, lien);
    });
  });
})();
