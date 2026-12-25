// L'adresse e-mail n'est pas dans le site : un service la donne au clic, après une vérification Turnstile.
const bloc = document.getElementById('courriel');
const demande = bloc.querySelector('button');
const etat = bloc.querySelector('[role=status]');
const { service, cle, attente, echec } = bloc.dataset;

const chargerTurnstile = () => new Promise((ok, ko) => {
  if (window.turnstile) return ok();
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  s.onload = ok;
  s.onerror = () => { s.remove(); ko(new Error('turnstile')); };
  document.head.append(s);
});

const obtenirJeton = (zone) => new Promise((ok, ko) => {
  const sombre = getComputedStyle(document.documentElement).colorScheme === 'dark';
  window.turnstile.render(zone, {
    sitekey: cle,
    action: 'courriel',
    appearance: 'interaction-only',
    language: document.documentElement.lang,
    theme: sombre ? 'dark' : 'light',
    callback: ok,
    'error-callback': () => { ko(new Error('turnstile')); return true; },
  });
});

demande.addEventListener('click', async () => {
  if (demande.getAttribute('aria-disabled') === 'true') return;
  demande.setAttribute('aria-disabled', 'true');
  etat.textContent = attente;
  const zone = document.createElement('div');
  etat.before(zone);
  try {
    await chargerTurnstile();
    const reponse = await fetch(service, { method: 'POST', body: await obtenirJeton(zone) });
    if (!reponse.ok) throw new Error(String(reponse.status));
    const { adresse } = await reponse.json();
    const lien = document.createElement('a');
    lien.href = 'mailto:' + adresse;
    lien.textContent = adresse;
    bloc.replaceChildren(lien);
    lien.focus();
  } catch {
    zone.remove();
    etat.textContent = echec;
    demande.removeAttribute('aria-disabled');
  }
});
demande.hidden = false;
