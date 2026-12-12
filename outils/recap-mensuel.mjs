/*
 * Récapitulatif mensuel de la mesure d'audience, envoyé par e-mail le 22 de chaque mois à 9 h (heure du Bénin).
 * Période : du 22 du mois précédent au 21 du mois en cours, comparée à la période d'avant.
 * Lancé par .github/workflows/recap-mensuel.yml. Aucune dépendance : Node 22 suffit.
 *
 * Variables d'environnement (secrets du dépôt GitHub) :
 *   GA_PROPRIETE        numéro de la propriété Google Analytics (Admin > Détails de la propriété), ex. 123456789
 *   GA_CLE_SERVICE      contenu du fichier JSON de la clé du compte de service, ajouté en « Lecteur » à la propriété
 *   GMAIL_ADRESSE       adresse Gmail qui envoie le récapitulatif
 *   GMAIL_MOT_DE_PASSE  mot de passe d'application de ce compte Gmail (pas le mot de passe habituel)
 *   RECAP_DESTINATAIRE  adresse(s) qui reçoivent le récapitulatif, séparées par des virgules
 * Options :
 *   RECAP_DEMO=1          chiffres fictifs, sans interroger Google Analytics (pour essayer l'envoi)
 *   RECAP_APERCU=1        n'envoie rien : écrit l'e-mail dans recap-apercu.html (sur votre ordinateur seulement)
 *   RECAP_FIN=AAAA-MM-21  dernier jour de la période (par défaut : le dernier 21 écoulé)
 *   SMTP_HOTE, SMTP_PORT  serveur d'envoi (par défaut smtp.gmail.com, port 465)
 *
 * Le dépôt est public : rien de ce qui est lu (chiffres, adresses) n'est écrit dans le journal de GitHub.
 */
import { createSign, randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import tls from 'node:tls';
import { pathToFileURL } from 'node:url';

const MARQUE = 'MakHom';
const SITE = 'https://devdjraaa.github.io/MakHoM/';
const DECALAGE_BENIN = 3600000; // UTC+1, sans heure d'été
const EVENEMENTS = ['demande_reservation', 'clic_question', 'clic_reserver'];
const METRIQUES = ['activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'averageSessionDuration', 'engagementRate'];

/* ---------- Période ---------- */

const jour = (a, m, j) => new Date(Date.UTC(a, m, j)).toISOString().slice(0, 10); // les mois hors limites basculent d'année

/** Période qui se termine le 21 du mois `m` (0 = janvier), et celle d'avant. */
function periodes(a, m) {
  return {
    actuelle: { debut: jour(a, m - 1, 22), fin: jour(a, m, 21) },
    precedente: { debut: jour(a, m - 2, 22), fin: jour(a, m - 1, 21) },
  };
}

/** Dernière période complète à la date donnée (par défaut : maintenant, à l'heure du Bénin). */
export function periodeAuJour(maintenant = Date.now(), fin = '') {
  if (fin) {
    const [a, m] = fin.split('-').map(Number);
    return periodes(a, m - 1);
  }
  const d = new Date(maintenant + DECALAGE_BENIN);
  const a = d.getUTCFullYear();
  const m = d.getUTCMonth();
  return periodes(a, d.getUTCDate() >= 22 ? m : m - 1);
}

const enLettres = (iso, annee = true) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', ...(annee ? { year: 'numeric' } : {}), timeZone: 'UTC' });
export const nomPeriode = (p) => `du ${enLettres(p.debut, p.debut.slice(0, 4) !== p.fin.slice(0, 4))} au ${enLettres(p.fin)}`;

/* ---------- Google Analytics (API Data, compte de service) ---------- */

async function jetonGoogle(cle) {
  const maintenant = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const corps = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: cle.client_email,
    scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: maintenant,
    exp: maintenant + 3600,
  })}`;
  const signature = createSign('RSA-SHA256').update(corps).sign(cle.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${corps}.${signature}` }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`connexion à Google refusée (${d.error_description || d.error || r.status}) : vérifier la clé GA_CLE_SERVICE`);
  return d.access_token;
}

async function lireAnalytics(p) {
  let cle;
  try { cle = JSON.parse(process.env.GA_CLE_SERVICE); } catch { throw new Error('GA_CLE_SERVICE n’est pas le contenu JSON de la clé du compte de service'); }
  const acces = await jetonGoogle(cle);
  const propriete = String(process.env.GA_PROPRIETE).trim();

  async function rapport(corps) {
    const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propriete}:runReport`, {
      method: 'POST',
      headers: { authorization: `Bearer ${acces}`, 'content-type': 'application/json' },
      body: JSON.stringify(corps),
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 403) throw new Error('Google Analytics refuse l’accès : ajouter l’adresse du compte de service en « Lecteur » dans la propriété, et activer l’API « Google Analytics Data API »');
    if (!r.ok) throw new Error(`Google Analytics : ${d.error?.message || r.status}`);
    return (d.rows || []).map((l) => ({ d: (l.dimensionValues || []).map((v) => v.value), m: (l.metricValues || []).map((v) => Number(v.value)) }));
  }
  const plage = (x) => [{ startDate: x.debut, endDate: x.fin }];
  const totaux = async (x) => {
    const [l] = await rapport({ dateRanges: plage(x), metrics: METRIQUES.map((name) => ({ name })) });
    return Object.fromEntries(METRIQUES.map((n, i) => [n, l ? l.m[i] : 0]));
  };
  const evenements = async (x) => {
    const lignes = await rapport({
      dateRanges: plage(x),
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: { filter: { fieldName: 'eventName', inListFilter: { values: EVENEMENTS } } },
    });
    const o = Object.fromEntries(EVENEMENTS.map((e) => [e, 0]));
    for (const l of lignes) o[l.d[0]] = l.m[0];
    return o;
  };
  const classement = async (dimension, metrique, nombre) =>
    (await rapport({
      dateRanges: plage(p.actuelle),
      dimensions: [{ name: dimension }],
      metrics: [{ name: metrique }],
      orderBys: [{ metric: { metricName: metrique }, desc: true }],
      limit: nombre,
    })).map((l) => [l.d[0], l.m[0]]);

  const [t, tAvant, e, eAvant, pays, sources, appareils] = await Promise.all([
    totaux(p.actuelle), totaux(p.precedente), evenements(p.actuelle), evenements(p.precedente),
    classement('countryId', 'activeUsers', 5), classement('sessionSource', 'sessions', 5), classement('deviceCategory', 'activeUsers', 4),
  ]);
  return { t, tAvant, e, eAvant, pays, sources, appareils };
}

/** Chiffres fictifs, pour essayer l'envoi et la mise en page sans Google Analytics. */
const demo = () => ({
  t: { activeUsers: 184, newUsers: 161, sessions: 236, screenPageViews: 302, averageSessionDuration: 97, engagementRate: 0.64 },
  tAvant: { activeUsers: 151, newUsers: 140, sessions: 190, screenPageViews: 251, averageSessionDuration: 88, engagementRate: 0.6 },
  e: { demande_reservation: 7, clic_question: 12, clic_reserver: 31 },
  eAvant: { demande_reservation: 4, clic_question: 12, clic_reserver: 22 },
  pays: [['BJ', 121], ['FR', 28], ['TG', 11], ['CI', 8], ['US', 5]],
  sources: [['(direct)', 142], ['google', 47], ['m.facebook.com', 26], ['l.instagram.com', 12], ['bing', 3]],
  appareils: [['mobile', 139], ['desktop', 41], ['tablet', 4]],
});

/* ---------- Mise en forme ---------- */

const nombre = new Intl.NumberFormat('fr-FR');
const pays = new Intl.DisplayNames(['fr'], { type: 'region' });
const echap = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ESPACE = ' '; // espace fine insécable, avant « % »

function nomPays(code) {
  try { return code && code !== '(not set)' ? pays.of(code) : 'Non précisé'; } catch { return code || 'Non précisé'; }
}
function nomSource(s) {
  if (s === '(direct)') return 'Accès direct (lien ouvert depuis une appli, tapé ou en favori)';
  if (s === '(not set)' || !s) return 'Non précisé';
  if (/whatsapp|wa\.me|l\.wl\.co/i.test(s)) return 'WhatsApp';
  if (/facebook|^fb\.|^l\.facebook|^lm\.facebook/i.test(s)) return 'Facebook';
  if (/instagram/i.test(s)) return 'Instagram';
  if (/^google/i.test(s)) return 'Recherche Google';
  if (/bing/i.test(s)) return 'Recherche Bing';
  if (/linkedin|lnkd/i.test(s)) return 'LinkedIn';
  if (/^t\.co$|twitter|^x\.com/i.test(s)) return 'X (Twitter)';
  return s;
}
const APPAREILS = { mobile: 'Téléphone', desktop: 'Ordinateur', tablet: 'Tablette', 'smart tv': 'Télévision' };
const duree = (s) => {
  const t = Math.round(s);
  return t < 60 ? `${t} s` : `${Math.floor(t / 60)} min ${String(t % 60).padStart(2, '0')} s`;
};
const pourcent = (x) => `${Math.round(x * 100)}${ESPACE}%`;

/** Évolution par rapport à la période d'avant. */
function evolution(a, b) {
  if (!b) return a ? 'nouveau' : '—';
  const v = Math.round(((a - b) / b) * 100);
  if (v === 0) return 'stable';
  return `${v > 0 ? '+' : '−'}${Math.abs(v)}${ESPACE}%`;
}

export function composer(p, d) {
  const titrePeriode = nomPeriode(p.actuelle);
  const sujet = `${MARQUE} · Récapitulatif ${titrePeriode}`;
  const cles = [
    ['Visiteurs', d.t.activeUsers, d.tAvant.activeUsers],
    ['Visites', d.t.sessions, d.tAvant.sessions],
    ['Demandes de réservation', d.e.demande_reservation, d.eAvant.demande_reservation],
    ['Questions sur WhatsApp', d.e.clic_question, d.eAvant.clic_question],
  ];
  const details = [
    ['Nouveaux visiteurs', nombre.format(d.t.newUsers), evolution(d.t.newUsers, d.tAvant.newUsers)],
    ['Pages vues', nombre.format(d.t.screenPageViews), evolution(d.t.screenPageViews, d.tAvant.screenPageViews)],
    ['Durée moyenne d’une visite', duree(d.t.averageSessionDuration), evolution(d.t.averageSessionDuration, d.tAvant.averageSessionDuration)],
    ['Visites vraiment consultées (plus de 10 s)', pourcent(d.t.engagementRate), ''],
    ['Clics sur « Réserver mes dates »', nombre.format(d.e.clic_reserver), evolution(d.e.clic_reserver, d.eAvant.clic_reserver)],
  ];
  const listes = [
    ['D’où viennent les visiteurs', d.pays.map(([c, n]) => [nomPays(c), n]), 'visiteurs'],
    ['Comment ils arrivent sur le site', d.sources.map(([s, n]) => [nomSource(s), n]), 'visites'],
    ['Sur quel appareil', d.appareils.map(([a, n]) => [APPAREILS[a] || a, n]), 'visiteurs'],
  ];
  const aucune = d.t.sessions === 0;
  const avant = `Comparaison avec la période ${nomPeriode(p.precedente)}.`;
  const notes = [
    'Seuls les visiteurs qui ont accepté la mesure d’audience sont comptés.',
    '« Demandes de réservation » : formulaires envoyés vers WhatsApp, prêts à partir ; l’envoi final se fait dans WhatsApp.',
    'Les chiffres du dernier jour peuvent encore s’ajuster de quelques visites dans Google Analytics.',
  ];

  // Version texte
  const texte = [
    `${MARQUE} · Récapitulatif ${titrePeriode}`,
    avant,
    '',
    ...(aucune ? ['Aucune visite mesurée sur la période.', ''] : []),
    ...cles.map(([n, a, b]) => `${n} : ${nombre.format(a)} (${evolution(a, b)})`),
    '',
    ...details.map(([n, v, e]) => `${n} : ${v}${e ? ` (${e})` : ''}`),
    ...listes.flatMap(([t, l, u]) => ['', `${t} (${u}) :`, ...(l.length ? l.map(([n, v]) => `  ${n} : ${nombre.format(v)}`) : ['  —'])]),
    '',
    ...notes,
    '',
    `Site : ${SITE}`,
    'Google Analytics : https://analytics.google.com/',
  ].join('\n');

  // Version HTML : tableaux et styles en ligne, pour les messageries.
  const POLICE = "font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const carte = ([n, a, b]) => `<td width="50%" style="padding:6px" valign="top"><div style="background:#fff;border:1px solid #e4e4e4;border-radius:14px;padding:16px 18px">
<div style="font-size:13px;color:#6a594b">${echap(n)}</div>
<div style="font-size:30px;font-weight:700;color:#1d130e;line-height:1.2;margin-top:4px">${nombre.format(a)}</div>
<div style="font-size:13px;color:${a >= b ? '#1f7a3f' : '#b9421a'};margin-top:2px">${echap(evolution(a, b))}</div></div></td>`;
  const ligne = (cells, fort = false) => `<tr>${cells.map((c, i) => `<td style="padding:9px 0;border-bottom:1px solid #eeeeee;font-size:14px;color:${i ? '#1d130e' : '#3d2f25'};${i ? 'text-align:right;white-space:nowrap;padding-left:12px;' : ''}${fort ? 'font-weight:600;' : ''}">${c}</td>`).join('')}</tr>`;
  const bloc = (titre, contenu) => `<tr><td style="padding:22px 24px 0"><div style="font-size:15px;font-weight:700;color:#1d130e;margin-bottom:6px">${echap(titre)}</div>${contenu}</td></tr>`;
  const tableau = (lignes) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${lignes.join('')}</table>`;

  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${echap(sujet)}</title></head>
<body style="margin:0;padding:0;background:#f2f2f2;${POLICE}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden">
<tr><td style="background:#e2561d;padding:24px">
<div style="font-size:22px;font-weight:700;color:#1d130e">${MARQUE}</div>
<div style="font-size:16px;color:#1d130e;margin-top:6px">Récapitulatif ${echap(titrePeriode)}</div>
<div style="font-size:13px;color:#3d1d0c;margin-top:4px">${echap(avant)}</div></td></tr>
${aucune ? `<tr><td style="padding:20px 24px 0;font-size:15px;color:#1d130e">Aucune visite mesurée sur la période.</td></tr>` : ''}
<tr><td style="padding:18px 18px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr>${carte(cles[0])}${carte(cles[1])}</tr><tr>${carte(cles[2])}${carte(cles[3])}</tr></table></td></tr>
${bloc('En détail', tableau(details.map(([n, v, e]) => ligne([echap(n), `${echap(v)}${e ? ` <span style="color:#6a594b;font-weight:400">(${echap(e)})</span>` : ''}`]))))}
${listes.map(([t, l, u]) => bloc(t, tableau(l.length ? l.map(([n, v]) => ligne([echap(n), `${nombre.format(v)} <span style="color:#6a594b">${u}</span>`])) : [ligne(['—', ''])]))).join('\n')}
<tr><td style="padding:22px 24px 24px;font-size:12px;line-height:1.6;color:#6a594b">${notes.map(echap).join('<br>')}<br><br>
<a href="${SITE}" style="color:#b9421a">Voir le site</a> · <a href="https://analytics.google.com/" style="color:#b9421a">Ouvrir Google Analytics</a></td></tr>
</table></td></tr></table></body></html>`;
  return { sujet, texte, html };
}

/* ---------- Envoi (SMTP sur TLS, authentification Gmail par mot de passe d'application) ---------- */

const base64Lignes = (s) => Buffer.from(s, 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n');
function enTete(s) {
  if (/^[\x20-\x7e]*$/.test(s)) return s;
  // En-tête non ASCII : morceaux encodés (RFC 2047) de 30 caractères au plus, repliés sur plusieurs lignes.
  const morceaux = Array.from(s).reduce((acc, c, i) => ((i % 30 ? (acc[acc.length - 1] += c) : acc.push(c)), acc), []);
  return morceaux.map((m) => `=?UTF-8?B?${Buffer.from(m, 'utf8').toString('base64')}?=`).join('\r\n ');
}

export function message({ de, a, sujet, texte, html }) {
  const frontiere = `makhom-${randomUUID()}`;
  return [
    `From: ${MARQUE} <${de}>`,
    `To: ${a.join(', ')}`,
    `Subject: ${enTete(sujet)}`,
    `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
    `Message-ID: <${randomUUID()}@makhom.recap>`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${frontiere}"`,
    '',
    `--${frontiere}`,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    base64Lignes(texte),
    `--${frontiere}`,
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    base64Lignes(html),
    `--${frontiere}--`,
    '',
  ].join('\r\n');
}

function envoyer({ hote, port, utilisateur, motDePasse, de, a, contenu }) {
  return new Promise((resoudre, rejeter) => {
    const prise = tls.connect({ host: hote, port, servername: hote });
    prise.setEncoding('utf8');
    prise.setTimeout(30000, () => prise.destroy(new Error('le serveur d’envoi ne répond plus')));
    let tampon = '';
    let attente = null;
    const verifier = () => {
      if (!attente) return;
      const lignes = tampon.split('\r\n');
      for (let i = 0; i < lignes.length - 1; i++) {
        if (/^\d{3} /.test(lignes[i])) {
          const reponse = lignes.slice(0, i + 1).join('\n');
          tampon = lignes.slice(i + 1).join('\r\n');
          const r = attente;
          attente = null;
          r(reponse);
          return;
        }
      }
    };
    prise.on('data', (morceau) => { tampon += morceau; verifier(); });
    prise.on('error', rejeter);
    const lire = () => new Promise((r) => { attente = r; verifier(); });
    const etape = async (commande, attendu, quoi) => {
      if (commande !== null) prise.write(`${commande}\r\n`);
      const reponse = await lire();
      if (!reponse.startsWith(attendu)) {
        const code = reponse.slice(0, 3);
        throw new Error(code === '535' ? 'Gmail refuse la connexion : vérifier GMAIL_ADRESSE et le mot de passe d’application GMAIL_MOT_DE_PASSE' : `envoi interrompu (${quoi}, code ${code})`);
      }
    };
    (async () => {
      await etape(null, '220', 'accueil');
      await etape('EHLO makhom', '250', 'présentation');
      await etape('AUTH LOGIN', '334', 'authentification');
      await etape(Buffer.from(utilisateur).toString('base64'), '334', 'authentification');
      await etape(Buffer.from(motDePasse).toString('base64'), '235', 'authentification');
      await etape(`MAIL FROM:<${de}>`, '250', 'expéditeur');
      for (const x of a) await etape(`RCPT TO:<${x}>`, '250', 'destinataire');
      await etape('DATA', '354', 'message');
      await etape(`${contenu}\r\n.`, '250', 'message');
      prise.write('QUIT\r\n');
      prise.end();
      resoudre();
    })().catch((e) => { prise.destroy(); rejeter(e); });
  });
}

/* ---------- Programme ---------- */

async function principal() {
  const env = process.env;
  const demoSeulement = Boolean(env.RECAP_DEMO);
  const apercu = Boolean(env.RECAP_APERCU);
  const requis = [...(demoSeulement ? [] : ['GA_PROPRIETE', 'GA_CLE_SERVICE']), ...(apercu ? [] : ['GMAIL_ADRESSE', 'GMAIL_MOT_DE_PASSE', 'RECAP_DESTINATAIRE'])];
  const manquants = requis.filter((n) => !env[n] || !env[n].trim());
  if (manquants.length) throw new Error(`secret(s) manquant(s) : ${manquants.join(', ')}`);

  const p = periodeAuJour(Date.now(), env.RECAP_FIN || '');
  const donnees = demoSeulement ? demo() : await lireAnalytics(p);
  const { sujet, texte, html } = composer(p, donnees);
  const sujetFinal = demoSeulement ? `[Essai, chiffres fictifs] ${sujet}` : sujet;

  if (apercu) {
    writeFileSync('recap-apercu.html', html);
    console.log(`Aperçu écrit dans recap-apercu.html (${nomPeriode(p.actuelle)}).`);
    return;
  }
  const a = env.RECAP_DESTINATAIRE.split(',').map((x) => x.trim()).filter(Boolean);
  const de = env.GMAIL_ADRESSE.trim();
  await envoyer({
    hote: env.SMTP_HOTE || 'smtp.gmail.com',
    port: Number(env.SMTP_PORT || 465),
    utilisateur: de,
    motDePasse: env.GMAIL_MOT_DE_PASSE.replace(/\s+/g, ''),
    de,
    a,
    contenu: message({ de, a, sujet: sujetFinal, texte, html }),
  });
  console.log(`Récapitulatif ${nomPeriode(p.actuelle)} envoyé à ${a.length} destinataire${a.length > 1 ? 's' : ''}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  principal().catch((e) => {
    console.error(`Récapitulatif non envoyé : ${e.message}`);
    process.exit(1);
  });
}
