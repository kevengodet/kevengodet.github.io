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

## Polices

DM Mono, Xanh Mono et VT323, sous licence SIL OFL (voir `assets/polices`).
