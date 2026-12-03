const DEFAULT_HOUSE_EDGE = 1;

function validatePositiveNumber(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} doit être un nombre supérieur à zéro.`);
  }
}

/**
 * Estime la probabilité théorique de réussite.
 * Exemple : multiplicateur 2x et avantage maison de 1 %
 * donnent une probabilité théorique de 49,5 %.
 *
 * Ce calcul est un modèle simplifié, pas une prédiction.
 */
export function estimateWinProbability(
  multiplier: number,
  houseEdge = DEFAULT_HOUSE_EDGE
): number {
  validatePositiveNumber(multiplier, "Le multiplicateur");

  if (multiplier <= 1) {
    throw new Error("Le multiplicateur doit être supérieur à 1.");
  }

  if (
    !Number.isFinite(houseEdge) ||
    houseEdge < 0 ||
    houseEdge >= 100
  ) {
    throw new Error("L'avantage maison doit être compris entre 0 et 100.");
  }

  return ((100 - houseEdge) / multiplier);
}

/**
 * Calcule le paiement brut théorique en cas de réussite.
 * Le montant inclut la mise initiale.
 */
export function calculatePotentialPayout(
  stake: number,
  multiplier: number
): number {
  validatePositiveNumber(stake, "La mise");
  validatePositiveNumber(multiplier, "Le multiplicateur");

  if (multiplier <= 1) {
    throw new Error("Le multiplicateur doit être supérieur à 1.");
  }

  return stake * multiplier;
}

/**
 * Calcule le bénéfice net théorique en cas de réussite.
 */
export function calculateNetProfit(
  stake: number,
  multiplier: number
): number {
  return calculatePotentialPayout(stake, multiplier) - stake;
}
