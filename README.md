# keven.fr

Mon site-CV, présenté comme une page de manuel. Il est servi par GitHub Pages à partir de la branche `main` : tout ce qui arrive sur `main` est mis en ligne.

## Modifier le contenu

Tout le texte est dans `_data`, en français et en anglais :

- `textes.yml` : présentation, méthode, titres de sections
- `creations.yml` : les projets mis en avant
- `bibliotheques.yml` : les bibliothèques PHP
- `competences.yml` : les langages et outils

La page `/3615/` lit les mêmes fichiers.

## Voir le site en local

```shell
gem install jekyll -v '~> 3.10'
jekyll serve
```

## Refaire les PDF

Après un changement de contenu :

```shell
outils/pdf.sh
```

## L'adresse e-mail

Elle n'est ni dans ce dépôt ni dans les PDF. Au clic, [Turnstile](https://developers.cloudflare.com/turnstile/) vérifie le visiteur, puis la fonction `cloudflare/courriel.js` renvoie l'adresse. Dans Cloudflare, cette fonction a deux secrets : `ADRESSE` et `TURNSTILE_SECRET`. Pour changer d'adresse, il suffit de modifier `ADRESSE` : le site n'a pas à être republié.

Dans `_config.yml`, `courriel.service` est l'URL de la fonction et `courriel.cle` la clé de site Turnstile. Les deux sont publiques.

## Polices

DM Mono, Xanh Mono et VT323, sous licence SIL OFL (voir `assets/polices`).
