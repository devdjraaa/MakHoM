/*
 * Mesure d'audience : Google Analytics 4, chargé seulement après l'accord du visiteur.
 * - Sans accord, aucun script de Google n'est chargé et aucun cookie n'est déposé.
 * - Le choix est gardé dans le navigateur : 13 mois pour un accord, 6 mois pour un refus ; ensuite la question revient.
 * - Le lien « Cookies » du pied de page rouvre le bandeau. Un refus après un accord arrête la mesure
 *   et efface les cookies de Google Analytics.
 * - Événements comptés (récapitulatif mensuel, outils/recap-mensuel.mjs) :
 *   demande_reservation (formulaire envoyé vers WhatsApp), clic_question (« Poser une question »),
 *   clic_reserver (bouton « Réserver mes dates » qui mène au formulaire).
 * L'identifiant de mesure vient du bloc <script id="donnees"> de la page (propositions/donnees.mjs).
 */
(function () {
  'use strict';
  var source = document.getElementById('donnees');
  var bandeau = document.getElementById('choix-mesure');
  if (!source || !bandeau) return;
  var id = JSON.parse(source.textContent).mesure;
  if (!id) return;

  var CLE = 'makhom-mesure';
  var JOUR = 86400000;
  var DUREES = { oui: 395 * JOUR, non: 182 * JOUR };
  var html = document.documentElement;
  var charge = false;
  var retour = null;

  function lireChoix() {
    try {
      var c = JSON.parse(localStorage.getItem(CLE) || 'null');
      if (c && DUREES[c.choix] && Date.now() - c.date < DUREES[c.choix]) return c.choix;
    } catch (e) { /* stockage indisponible : la question sera posée */ }
    return null;
  }
  function garderChoix(choix) {
    try { localStorage.setItem(CLE, JSON.stringify({ choix: choix, date: Date.now() })); } catch (e) { /* ignoré */ }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function demarrer() {
    window['ga-disable-' + id] = false;
    if (charge) return;
    charge = true;
    gtag('js', new Date());
    // Mesure d'audience seulement : ni signaux Google, ni personnalisation publicitaire.
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  function arreter() {
    window['ga-disable-' + id] = true;
    document.cookie.split(';').forEach(function (c) {
      var nom = c.split('=')[0].trim();
      if (!/^_ga/.test(nom)) return;
      var expire = nom + '=; Max-Age=0; path=/';
      document.cookie = expire;
      document.cookie = expire + '; domain=' + location.hostname;
      document.cookie = expire + '; domain=.' + location.hostname;
    });
  }

  function evenement(nom, parametres) {
    if (charge && !window['ga-disable-' + id]) gtag('event', nom, parametres || {});
  }

  function ouvrir(focaliser) {
    bandeau.hidden = false;
    html.classList.add('choix-ouvert');
    if (focaliser) bandeau.querySelector('[data-mesure="non"]').focus();
  }
  function fermer() {
    bandeau.hidden = true;
    html.classList.remove('choix-ouvert');
  }

  bandeau.addEventListener('click', function (e) {
    var bouton = e.target.closest('[data-mesure]');
    if (!bouton) return;
    var choix = bouton.getAttribute('data-mesure');
    garderChoix(choix);
    fermer();
    if (choix === 'oui') demarrer();
    else arreter();
    if (retour) { retour.focus(); retour = null; }
  });

  // Lien « Cookies » en pied de page, pour changer d'avis à tout moment.
  var pied = document.querySelector('.pied-bas');
  if (pied) {
    var lien = document.createElement('button');
    lien.type = 'button';
    lien.className = 'pied-cookies';
    lien.textContent = 'Cookies';
    pied.appendChild(document.createTextNode(' · '));
    pied.appendChild(lien);
    lien.addEventListener('click', function () { retour = lien; ouvrir(true); });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-question')) evenement('clic_question');
    else if (a.getAttribute('href') === '#reserver') evenement('clic_reserver');
  });
  document.addEventListener('makhom:reservation', function (e) {
    evenement('demande_reservation', { jours: e.detail.jours, personnes: e.detail.personnes });
  });

  var choix = lireChoix();
  if (choix === 'oui') demarrer();
  else if (choix === null) {
    // La question attend la fin de l'arrivée sur la page (volets, environ 2,5 s).
    setTimeout(function () { ouvrir(false); }, html.classList.contains('anim') ? 2600 : 600);
  }
})();
