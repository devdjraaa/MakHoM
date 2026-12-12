/*
 * Socle commun : estimation du séjour, message WhatsApp prérempli, bouton flottant.
 * Les chiffres viennent du bloc <script id="donnees"> de la page, écrit depuis propositions/donnees.mjs.
 * Sans JavaScript, le formulaire s'envoie quand même vers WhatsApp avec un message simple.
 */
(function () {
  'use strict';
  var source = document.getElementById('donnees');
  if (!source) return;
  var d = JSON.parse(source.textContent);
  var nombre = new Intl.NumberFormat('fr-FR');
  var fcfa = function (n) { return nombre.format(n) + ' FCFA'; };
  var JOUR = 86400000;

  function lienWhatsApp(texte) {
    return 'https://wa.me/' + (d.whatsapp || '') + '?text=' + encodeURIComponent(texte);
  }

  document.querySelectorAll('[data-question]').forEach(function (a) {
    a.href = lienWhatsApp('Bonjour, j’ai une question sur l’appartement de ' + d.lieu + '.');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  function aujourdhui() {
    var t = new Date();
    return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function versUTC(iso) {
    var p = iso.split('-');
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }
  function enLettres(iso) {
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function pluriel(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

  function calculer(entree) {
    var jours = Math.round((versUTC(entree.depart) - versUTC(entree.arrivee)) / JOUR);
    var location = d.prixJour * jours;
    var semaines = Math.ceil(jours / 7);
    var wifi = entree.wifi ? d.wifiSemaine * semaines : 0;
    var menage = entree.menage ? d.menage : 0;
    var acompte = Math.round(location / 3);
    return {
      jours: jours, location: location, semaines: semaines, wifi: wifi, menage: menage,
      total: location + wifi + menage, acompte: acompte, solde: location - acompte,
    };
  }

  function initReservation(form) {
    var champ = function (nom) { return form.querySelector('[data-champ="' + nom + '"]'); };
    var arrivee = champ('arrivee');
    var depart = champ('depart');
    var personnes = champ('personnes');
    var wifi = champ('wifi');
    var menage = champ('menage');
    var recap = form.querySelector('[data-recap]');
    var erreur = form.querySelector('[data-erreur]');
    var attente = recap.innerHTML;
    var min = aujourdhui();
    arrivee.min = min;
    depart.min = min;
    form.noValidate = true;

    function lire() {
      return { arrivee: arrivee.value, depart: depart.value, personnes: +personnes.value, wifi: wifi.checked, menage: menage.checked };
    }

    function verifier(e) {
      if (!e.arrivee) return { champ: arrivee, message: 'Choisissez une date d’arrivée.' };
      if (e.arrivee < min) return { champ: arrivee, message: 'L’arrivée ne peut pas être une date passée.' };
      if (!e.depart) return { champ: depart, message: 'Choisissez une date de départ.' };
      if (e.depart <= e.arrivee) return { champ: depart, message: 'Le départ doit être au moins un jour après l’arrivée.' };
      return null;
    }

    function signaler(probleme) {
      [arrivee, depart].forEach(function (c) { c.removeAttribute('aria-invalid'); });
      erreur.textContent = probleme ? probleme.message : '';
      if (probleme) probleme.champ.setAttribute('aria-invalid', 'true');
    }

    function ligne(terme, valeur, classe) {
      return '<div' + (classe ? ' class="' + classe + '"' : '') + '><dt>' + terme + '</dt><dd>' + valeur + '</dd></div>';
    }

    function afficher() {
      var e = lire();
      if (e.arrivee) depart.min = e.arrivee;
      var probleme = verifier(e);
      if (probleme) {
        recap.innerHTML = attente;
        if (e.arrivee && e.depart) signaler(probleme); else signaler(null);
        return null;
      }
      signaler(null);
      var c = calculer(e);
      recap.innerHTML = '<dl>' +
        ligne('Location · ' + fcfa(d.prixJour) + ' × ' + pluriel(c.jours, 'jour'), fcfa(c.location)) +
        (e.wifi ? ligne('Wi-Fi · ' + pluriel(c.semaines, 'semaine'), fcfa(c.wifi)) : '') +
        (e.menage ? ligne('Ménage de sortie', fcfa(c.menage)) : '') +
        ligne('Électricité', 'selon le compteur') +
        ligne('Total hors électricité', fcfa(c.total), 'resa-total') +
        ligne('Acompte à la réservation (1/3 de la location)', fcfa(c.acompte)) +
        ligne('Solde de la location à la remise des clés', fcfa(c.solde)) + '</dl>';
      return c;
    }

    form.addEventListener('input', afficher);
    form.addEventListener('change', afficher);

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      var e = lire();
      var probleme = verifier(e);
      if (probleme) {
        signaler(probleme);
        probleme.champ.focus();
        return;
      }
      var c = afficher();
      var message = [
        'Bonjour, je souhaite réserver l’appartement de ' + d.lieu + '.',
        'Arrivée : ' + enLettres(e.arrivee),
        'Départ : ' + enLettres(e.depart) + ' (' + pluriel(c.jours, 'jour') + ')',
        'Personnes : ' + e.personnes,
        'Wi-Fi : ' + (e.wifi ? 'oui (' + pluriel(c.semaines, 'semaine') + ')' : 'non'),
        'Ménage de sortie : ' + (e.menage ? 'oui' : 'non'),
        'Estimation : ' + fcfa(c.total) + ' hors électricité, dont un acompte de ' + fcfa(c.acompte) + ' à la réservation.',
        'Ces dates sont-elles disponibles ?',
      ].join('\n');
      window.open(lienWhatsApp(message), '_blank', 'noopener');
      // Signal pour la mesure d'audience (assets/mesure.js), s'il y en a une et que le visiteur l'a acceptée.
      document.dispatchEvent(new CustomEvent('makhom:reservation', { detail: { jours: c.jours, personnes: e.personnes } }));
    });
  }

  document.querySelectorAll('[data-resa]').forEach(initReservation);

  // Bouton WhatsApp flottant : visible une fois l'accueil sorti de l'écran.
  var accueil = document.querySelector('[data-accueil]');
  var flottant = document.querySelector('.flottant');
  if (accueil && flottant && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entrees) {
      flottant.classList.toggle('est-visible', !entrees[0].isIntersecting);
    }).observe(accueil);
  } else if (flottant) {
    flottant.classList.add('est-visible');
  }
})();
