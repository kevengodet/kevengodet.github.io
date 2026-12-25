const D = JSON.parse(document.getElementById('donnees').textContent);
const LETTRES = {
  K: ['##.##', '##.##', '####.', '###..', '####.', '##.##', '##.##'],
  E: ['#####', '##...', '##...', '####.', '##...', '##...', '#####'],
  V: ['##.##', '##.##', '##.##', '##.##', '##.##', '.###.', '..#..'],
  N: ['##..##', '###.##', '######', '######', '##.###', '##..##', '##..##'],
};
const TRAMES = ['#fff', '#ffee58', '#ffee58', '#6ff0f0', '#6ff0f0', '#ff7bff', '#7d8bff'];

const UI = {
  fr: {
    saisie: 'Tapez un numéro ou un mot, puis Envoi :', role: 'Lead développeur', menu: 'Sommaire',
    touches: { sommaire: 'Sommaire', retour: 'Retour', suite: 'Suite', guide: 'Guide', envoi: 'Envoi', langue: 'English', fin: 'Connexion/Fin' },
    gris: ['Gris d’origine', 'Couleur'],
    titres: ['Créations', 'Bibliothèques PHP', 'Compétences', 'Méthode', 'Contact', 'Guide'],
    projet: 'Pour un projet ou une question.', adresse: 'Demander l’adresse au manuel', code: 'Pour lire le code.',
    vide: 'Tapez d’abord un numéro de 1 à 5.', inconnu: 'Mot inconnu. La touche Guide liste ceux qui marchent.',
    guide: [['1 à 5', 'Ouvre une page. Suite et Retour passent de l’une à l’autre.'], ['php, django, éducation, livres, contact', 'Les mots aussi fonctionnent.'], ['Et le reste', 'Quelques commandes Unix ont survécu à la traversée. À vous de les trouver.']],
    reponses: { sudo: 'Accès refusé. Ceci est un Minitel.', whoami: 'Un visiteur de bon goût.', vim: 'Même ici, on ne sait pas comment en sortir.', rm: 'Rien à effacer : l’écran est en lecture seule.', ulla: 'Vous vous trompez de service.', 3615: 'Vous y êtes déjà.' },
  },
  en: {
    saisie: 'Type a number or a word, then Send:', role: 'Lead developer', menu: 'Contents',
    touches: { sommaire: 'Contents', retour: 'Back', suite: 'Next', guide: 'Guide', envoi: 'Send', langue: 'Français', fin: 'Hang up' },
    gris: ['Original grey', 'Colour'],
    titres: ['Work', 'PHP libraries', 'Skills', 'Method', 'Contact', 'Guide'],
    projet: 'For a project or a question.', adresse: 'Ask the manual for the address', code: 'To read the code.',
    vide: 'Type a number from 1 to 5 first.', inconnu: 'Unknown word. The Guide key lists the ones that work.',
    guide: [['1 to 5', 'Opens a page. Next and Back move between them.'], ['php, django, education, books, contact', 'Words work too.'], ['And the rest', 'A few Unix commands survived the crossing. Yours to find.']],
    reponses: { sudo: 'Permission denied. This is a Minitel.', whoami: 'A visitor of good taste.', vim: 'Nobody knows how to quit it here either.', rm: 'Nothing to delete: this screen is read-only.', ulla: 'Wrong service.', 3615: 'You are already here.' },
  },
};
const COULEURS = ['#ffee58', '#6ff0f0', '#7dff8a', '#ff9dff', '#fff', '#ffee58'];
const MOTS = {
  sommaire: 0, contents: 0, home: 0, cd: 0, creations: 1, work: 1, education: 1, livres: 1, books: 1, librairie: 1, django: 1, python: 1,
  php: 2, bibliotheques: 2, libs: 2, symfony: 2, competences: 3, skills: 3, methode: 4, method: 4, contact: 5, mail: 5,
  guide: 6, help: 6, aide: 6, man: 6, ls: 6,
};

let langue = location.search === '?en' ? 'en' : 'fr';
let page = 0;
let gris = false;
const $ = (id) => document.getElementById(id);
const noeud = (nom, props = {}, ...enfants) => { const n = Object.assign(document.createElement(nom), props); n.append(...enfants); return n; };

// Une fiche : [nom, texte, adresse, libellé du lien]
function fiches(n) {
  const u = UI[langue];
  return [
    () => D.creations.map((c) => [c.nom, c[langue], c.url, c.lien]),
    () => D.bibliotheques.map((b) => ['', b[langue], b.url, b.nom]),
    () => D.competences.map((c) => [c.nom[langue], c.texte[langue]]),
    () => D.textes[langue].options.map((o) => [o.nom[0].toUpperCase() + o.nom.slice(1), o.texte]),
    () => [...(D.courriel ? [['E-mail', u.projet, (langue === 'en' ? '/en/' : '/') + '#contact', u.adresse]] : []), ['GitHub', u.code, D.github, D.github.replace('https://', '')]],
    () => u.guide,
  ][n - 1]();
}

function mosaique() {
  const titre = noeud('h1', { className: 'mosaique', ariaLabel: 'Keven' });
  TRAMES.forEach((couleur, y) => {
    const ligne = [...'KEVEN'].map((l) => LETTRES[l][y]).join('.');
    for (const point of ligne) {
      const i = noeud('i');
      if (point === '#') i.style.setProperty('--c', couleur);
      titre.append(i);
    }
  });
  return titre;
}

function accueil() {
  const u = UI[langue];
  const menu = noeud('nav', { className: 'menu', ariaLabel: u.menu });
  for (let n = 1; n <= 5; n++) menu.append(noeud('button', { type: 'button', onclick: () => aller(n) }, noeud('span', {}, String(n)), u.titres[n - 1]));
  return [mosaique(), noeud('p', { className: 'accroche' }, noeud('b', {}, u.role), D.textes[langue].resume), menu];
}

function interieur(n) {
  const titre = noeud('h2', {}, UI[langue].titres[n - 1]);
  titre.style.setProperty('--c', COULEURS[n - 1]);
  const liste = noeud('div', { className: 'fiches' });
  for (const [nom, texte, url, lien] of fiches(n)) {
    const f = noeud('div');
    if (nom) f.append(noeud('b', {}, nom));
    if (!nom && url) f.append(noeud('a', { href: url }, lien));
    f.append(noeud('p', {}, texte));
    if (nom && url) f.append(noeud('a', { href: url }, lien));
    liste.append(f);
  }
  return [titre, liste];
}

function dessiner() {
  const u = UI[langue];
  document.documentElement.lang = langue;
  document.body.classList.toggle('gris', gris);
  $('page').replaceChildren(...(page === 0 ? accueil() : interieur(page)));
  document.querySelector('label').textContent = u.saisie;
  for (const b of document.querySelectorAll('[data-touche]')) b.textContent = b.dataset.touche === 'gris' ? u.gris[Number(gris)] : u.touches[b.dataset.touche];
}

function aller(n) {
  page = n;
  $('code').value = '';
  $('message').textContent = '';
  dessiner();
  scrollTo(0, 0);
  // Sur téléphone, le focus ouvrirait le clavier à chaque page.
  if (matchMedia('(pointer: fine)').matches) $('code').focus({ preventScroll: true });
}
const raccrocher = () => { location.href = langue === 'en' ? '/en/' : '/'; };

$('saisie').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = UI[langue];
  const mot = $('code').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/\s+/)[0];
  if (/^[0-6]$/.test(mot)) return aller(Number(mot));
  if (mot === 'exit' || mot === 'fin') return raccrocher();
  if (Object.hasOwn(MOTS, mot)) return aller(MOTS[mot]);
  const reponse = Object.hasOwn(u.reponses, mot) ? u.reponses[mot] : null;
  if (reponse) $('code').value = '';
  $('message').textContent = reponse || (mot ? u.inconnu : u.vide);
});

const TOUCHES = {
  sommaire: () => aller(0),
  guide: () => aller(6),
  suite: () => aller(page >= 5 ? 0 : page + 1),
  retour: () => aller(page === 0 ? 5 : page === 6 ? 0 : page - 1),
  langue: () => { langue = langue === 'fr' ? 'en' : 'fr'; $('message').textContent = ''; dessiner(); },
  gris: () => { gris = !gris; dessiner(); },
  fin: raccrocher,
};
for (const b of document.querySelectorAll('[data-touche]')) if (TOUCHES[b.dataset.touche]) b.addEventListener('click', TOUCHES[b.dataset.touche]);

dessiner();
