import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import {
  estimateWinProbability,
  calculatePotentialPayout,
  calculateNetProfit
} from "./limbo.js";

const rl = readline.createInterface({ input, output });

async function askNumber(question: string): Promise<number> {
  const answer = await rl.question(question);
  const value = Number(answer.replace(",", "."));

  if (!Number.isFinite(value) || value <= 0) {
    console.log("Valeur invalide. Réessaie.");
    return askNumber(question);
  }

  return value;
}

function displayMenu(): void {
  console.log("\n==================================");
  console.log("       STAKE LIMBO ASSISTANT");
  console.log("==================================");
  console.log("  1. Estimer une probabilité");
  console.log("  2. Calculer un paiement théorique");
  console.log("  3. Calculer un bénéfice net");
  console.log("  0. Quitter");
  console.log("----------------------------------");
  console.log("  Outil éducatif : aucune prédiction");
  console.log("  ni garantie de gain.");
  console.log("==================================\n");
}

async function main(): Promise<void> {
  let running = true;

  while (running) {
    displayMenu();

    const choice = (await rl.question("Ton choix : ")).trim();

    try {
      switch (choice) {
        case "1": {
          const multiplier = await askNumber(
            "Multiplicateur cible (ex. 2) : "
          );

          const probability = estimateWinProbability(multiplier);

          console.log(
            `Probabilité théorique : ${probability.toFixed(2)} %`
          );
          break;
        }

        case "2": {
          const stake = await askNumber("Montant de la mise fictive : ");
          const multiplier = await askNumber("Multiplicateur cible : ");

          const payout = calculatePotentialPayout(stake, multiplier);

          console.log(`Paiement brut théorique : ${payout.toFixed(2)}`);
          break;
        }

        case "3": {
          const stake = await askNumber("Montant de la mise fictive : ");
          const multiplier = await askNumber("Multiplicateur cible : ");

          const profit = calculateNetProfit(stake, multiplier);

          console.log(`Bénéfice net théorique : ${profit.toFixed(2)}`);
          break;
        }

        case "0":
          running = false;
          console.log("Fermeture de l'assistant. À bientôt !");
          break;

        default:
          console.log("Choix inconnu. Sélectionne 0, 1, 2 ou 3.");
      }
    } catch (error) {
      console.error(
        "Erreur :",
        error instanceof Error ? error.message : error
      );
    }
  }

  rl.close();
}

main().catch((error: unknown) => {
  console.error("Erreur fatale :", error);
  rl.close();
  process.exitCode = 1;
});
