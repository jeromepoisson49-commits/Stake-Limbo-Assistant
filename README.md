# Stake Limbo Assistant

Assistant éducatif en TypeScript consacré aux calculs théoriques du jeu Limbo.

## Fonctionnalités

- Menu interactif dans le terminal.
- Estimation de probabilités théoriques.
- Calcul du paiement brut potentiel.
- Calcul du bénéfice net potentiel.
- Tests automatisés.

## Installation

```bash
npm install
```

## Démarrage

```bash
npm run dev
```

## Compilation

```bash
npm run build
```

## Tests

```bash
npm test
```

## Modèle mathématique

Probabilité théorique (%) = (100 - avantage maison) / multiplicateur

Avec un avantage maison de 1 % :

- 2x : 49,5 %
- 5x : 19,8 %
- 10x : 9,9 %

Ces valeurs sont des estimations théoriques, pas des prédictions.

## Avertissement

Ce projet est éducatif. Il ne prédit pas les résultats,
ne garantit aucun gain, ne se connecte pas à Stake
et ne réalise aucune mise automatiquement.

Les résultats des parties indépendantes ne peuvent pas
être déduits des résultats précédents.
