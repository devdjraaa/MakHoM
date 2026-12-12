/*
 * Seule source des faits affichés par les propositions.
 * Tout vient du contrat de location saisonnière (client/contrat/) ou de ce que montrent les photos.
 * Ce qui manque est marqué « À COMPLÉTER » : rien n'est inventé.
 */

export const logement = {
  marque: 'MakHom', // À CONFIRMER : nom affiché du site
  type: 'Appartement meublé',
  quartier: 'Zopah',
  ville: 'Abomey-Calavi',
  pays: 'Bénin',
  // Contrat, article 3
  prixJour: 30000,
  acompte: '1/3',
  paiements: ['virement bancaire', 'Mobile Money (MoMo)'],
  // Contrat, article 2
  capacite: 6,
  // Donnés par l'utilisateur le 2026-12-10 (titre de l'accueil)
  chambres: 3,
  salons: 1,
  // Contrat, article 4
  wifiSemaine: 5000,
  menage: 5000,
  // Contrat, article 5
  annulationJours: 7,
  // Contrat, article 7
  vehicules: 1,
  // Numéro WhatsApp de réservation, fourni le 2026-12-08 : +229 01 55 51 00 00 (Bénin, numéro à 10 chiffres).
  // Chiffres seulement, indicatif compris, sans « + » : c'est le format des liens wa.me.
  whatsapp: '2290155510000',
};

/** Les espaces, dans l'ordre de la visite. Textes limités à ce que les photos montrent. */
export const pieces = [
  {
    id: 'sejour',
    nom: 'Le séjour',
    court: 'Séjour',
    photo: 'sejour',
    alt: 'Grand séjour lumineux : mur ardoise, deux fenêtres ouvertes sur la verdure, ventilateur de plafond, climatiseur et salon en rotin',
    texte: 'Deux grandes fenêtres sur la verdure, un mur ardoise, un ventilateur au plafond et la climatisation. La lumière entre de deux côtés.',
  },
  {
    id: 'salon',
    nom: 'Le coin salon',
    court: 'Salon',
    photo: 'salon',
    alt: 'Deux fauteuils et un canapé en rotin tressé, coussins en pagne orange et rouge, table basse en rotin, climatiseur au mur',
    texte: 'Fauteuils et canapé en rotin tressé, coussins en pagne, table basse assortie. La fenêtre donne sur les toits.',
  },
  {
    id: 'repas',
    nom: 'Le coin repas',
    court: 'Repas',
    photo: 'salle-a-manger',
    alt: 'Table en bois massif à plateau blanc entourée de six chaises, desserte en laiton, passe-plat ouvert sur la cuisine',
    texte: 'Une table de six couverts en bois massif, une desserte en laiton et un passe-plat ouvert sur la cuisine.',
  },
  {
    id: 'cuisine',
    nom: 'La cuisine',
    court: 'Cuisine',
    photo: 'cuisine',
    alt: 'Cuisine aux murs carrelés de blanc, évier inox, placards en bois, sol en carreaux gris, passe-plat vers le coin repas',
    texte: 'Plan de travail carrelé, évier inox, placards en bois. Le passe-plat la relie au coin repas.',
  },
  {
    id: 'chambre',
    nom: 'La chambre',
    court: 'Chambre',
    photo: 'chambre',
    alt: 'Chambre avec lit double en bois et draps gris, fenêtres sur les palmiers, porte ouverte sur une salle d’eau',
    texte: 'Un lit double en bois, des fenêtres sur les palmiers, et une porte qui ouvre sur sa salle d’eau.',
  },
  {
    id: 'bain',
    nom: 'La salle de bain',
    court: 'Bain',
    photo: 'salle-de-bain',
    alt: 'Salle de bain au carrelage effet marbre avec baignoire, douchette, lavabo sur colonne, miroir et fenêtre',
    texte: 'Baignoire avec douchette, lavabo sur colonne, carrelage effet marbre et une fenêtre pour la lumière du jour.',
  },
];

/** Ce que comprend le séjour (contrat, articles 1, 2, 4 et 7). */
export const essentiel = [
  { titre: `Jusqu’à ${logement.capacite} personnes`, texte: 'Capacité maximale du logement.' },
  { titre: 'Entièrement meublé', texte: 'Meubles, équipements et accessoires présents dans les lieux.' },
  { titre: 'Cour et jardin', texte: 'À votre disposition pendant le séjour.' },
  { titre: `Stationnement pour ${logement.vehicules} véhicule`, texte: 'Dans la cour, pendant tout le séjour.' },
  { titre: 'Wi-Fi en option', texte: `${fcfa(logement.wifiSemaine)} par semaine.` },
  { titre: 'Ménage de sortie en option', texte: `${fcfa(logement.menage)}, assuré par le concierge.` },
];

/** Conditions du contrat, regroupées pour le voyageur. */
export const conditions = [
  {
    titre: 'Réserver et payer',
    points: [
      `À la réservation, un acompte d’un tiers (1/3) du montant de la location.`,
      'Le solde au plus tard à la remise des clés.',
      `Par ${logement.paiements.join(' ou ')}. Chaque paiement donne lieu à une preuve.`,
    ],
  },
  {
    titre: 'Annuler',
    points: [
      `Gratuit jusqu’à ${logement.annulationJours} jours avant l’arrivée : les sommes versées sont remboursées par le même moyen de paiement.`,
      `À moins de ${logement.annulationJours} jours, prenez contact : les conséquences se décident ensemble.`,
    ],
  },
  {
    titre: 'Pendant le séjour',
    points: [
      `${logement.capacite} personnes au plus, déclarées à la réservation.`,
      'Fêtes et événements seulement avec l’accord préalable de la propriétaire.',
      'Ni sous-location ni cession du logement.',
      'Une prolongation se demande à l’avance et peut être facturée en plus.',
    ],
  },
  {
    titre: 'Électricité et départ',
    points: [
      'L’électricité est à la charge du locataire : relevé du compteur à la remise des clés, puis au départ, au tarif du fournisseur.',
      'État des lieux à l’arrivée et au départ ; les dégradations peuvent être facturées sur justificatifs.',
      'Heures d’arrivée et de départ convenues avec vous à la réservation.',
    ],
  },
];

export const faq = [
  {
    q: `Que comprend le prix de ${fcfa(logement.prixJour)} par jour ?`,
    r: `La location du logement meublé pour ${logement.capacite} personnes au plus, avec la cour, le jardin et une place de stationnement. L’électricité est en plus, selon le compteur. Le Wi-Fi et le ménage de sortie sont en option.`,
  },
  {
    q: 'Comment réserver ?',
    r: `Choisissez vos dates dans le formulaire et envoyez la demande sur WhatsApp. L’hôte vous confirme la disponibilité. À la réservation, vous versez un acompte d’un tiers du montant de la location.`,
  },
  {
    q: 'Comment payer ?',
    r: `Par ${logement.paiements.join(' ou ')}. L’acompte à la réservation, le solde au plus tard à la remise des clés.`,
  },
  {
    q: 'Puis-je annuler ?',
    r: `Oui, gratuitement jusqu’à ${logement.annulationJours} jours avant l’arrivée : vous êtes remboursé par le même moyen de paiement. À moins de ${logement.annulationJours} jours, contactez l’hôte pour en parler.`,
  },
  {
    q: 'Comment l’électricité est-elle comptée ?',
    r: 'Le compteur est relevé avec vous à la remise des clés, puis au départ. La différence est facturée au tarif du fournisseur d’électricité.',
  },
  {
    q: 'Peut-on venir en voiture ?',
    r: `Oui : ${logement.vehicules} véhicule peut stationner dans la cour pendant le séjour.`,
  },
  {
    q: 'À quelle heure arriver et partir ?',
    r: 'Les heures d’arrivée et de départ, et la remise des clés, se fixent avec vous au moment de la réservation.',
  },
];

/** Montant en FCFA, espaces fines insécables comme en français. */
export function fcfa(n) {
  return `${new Intl.NumberFormat('fr-FR').format(n)} FCFA`;
}

export const lieu = `${logement.quartier}, ${logement.ville}`;

/**
 * Adresse publique du site, avec la barre finale. Sert aux aperçus des liens partagés (WhatsApp, Facebook…),
 * qui demandent des adresses complètes. À changer ici seulement si le site passe sur son propre nom de domaine.
 */
export const adresseSite = 'https://devdjraaa.github.io/MakHoM/';

/** Réalisation du site, citée en pied de page avec un lien. */
export const credit = { nom: 'Novafriq', adresse: 'https://novafriq.africa/' };

/**
 * Mesure d'audience : Google Analytics 4, sur la page en ligne seulement, chargé après l'accord du visiteur
 * (bandeau, assets/mesure.js). `google` est l'identifiant de mesure « G-… » du flux Web de la propriété
 * (Admin > Flux de données). Vide : ni bandeau ni mesure.
 */
export const mesure = { google: 'G-6SGB9YV3C8' };

/**
 * Image de ces aperçus : la deuxième photo de la galerie, recadrée en 1200 × 630 par outils/partage.py.
 * Le texte décrit ce que montre le recadrage (le climatiseur, en haut de la photo, n'y figure pas).
 */
export const partage = {
  photo: pieces[1].photo,
  alt: 'Le coin salon : deux fauteuils et un canapé en rotin tressé, coussins en pagne orange et rouge, table basse en rotin, fenêtre sur les toits',
};
