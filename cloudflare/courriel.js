// Donne l'adresse de contact à un visiteur que Turnstile a validé.
// Secrets à saisir dans Cloudflare, jamais ici : ADRESSE (l'adresse e-mail) et TURNSTILE_SECRET.
const SITE = 'https://keven.fr';
const VERIFICATION = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const ENTETES = {
  'Access-Control-Allow-Origin': SITE,
  'Access-Control-Allow-Methods': 'POST',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex',
};
const repondre = (statut, corps) => Response.json(corps, { status: statut, headers: ENTETES });

async function visiteurValide(jeton, env) {
  const r = await fetch(VERIFICATION, {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: jeton }),
  });
  const v = await r.json();
  return v.success === true && v.hostname === new URL(SITE).hostname && v.action === 'courriel';
}

export default {
  async fetch(requete, env) {
    if (requete.method === 'OPTIONS') return new Response(null, { status: 204, headers: ENTETES });
    if (requete.method !== 'POST' || requete.headers.get('Origin') !== SITE) return repondre(403, { erreur: 'refus' });
    if (!env.ADRESSE || !env.TURNSTILE_SECRET) return repondre(500, { erreur: 'configuration' });
    const jeton = (await requete.text()).trim();
    if (!jeton || jeton.length > 2048) return repondre(400, { erreur: 'jeton' });
    try {
      if (!(await visiteurValide(jeton, env))) return repondre(403, { erreur: 'refus' });
    } catch {
      return repondre(502, { erreur: 'verification' });
    }
    return repondre(200, { adresse: env.ADRESSE });
  },
};
