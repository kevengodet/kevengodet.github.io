// Bouton de thème : suit le système tant que le visiteur n'a rien choisi.
const racine = document.documentElement;
const bouton = document.getElementById('theme');
const systeme = matchMedia('(prefers-color-scheme: dark)');
const actuel = () => racine.dataset.theme || (systeme.matches ? 'sombre' : 'clair');
const autre = () => (actuel() === 'sombre' ? 'clair' : 'sombre');
const afficher = () => { bouton.textContent = bouton.dataset[autre()]; };

bouton.addEventListener('click', () => {
  racine.dataset.theme = autre();
  try { localStorage.setItem('theme', racine.dataset.theme); } catch (e) { /* navigation privée */ }
  afficher();
});
systeme.addEventListener('change', afficher);
bouton.hidden = false;
afficher();

// Composer 3615 au clavier appelle le Minitel.
let compose = '';
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
  compose = (compose + e.key).slice(-4);
  if (compose === '3615') location.href = document.querySelector('.pied a').href;
});
