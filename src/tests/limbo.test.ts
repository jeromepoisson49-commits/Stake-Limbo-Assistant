import test from "node:test";
import assert from "node:assert/strict";

import {
  estimateWinProbability,
  calculatePotentialPayout,
  calculateNetProfit
} from "../src/limbo.js";

test("probabilité théorique à 2x", () => {
  assert.equal(estimateWinProbability(2), 49.5);
});

test("probabilité théorique à 10x", () => {
  assert.equal(estimateWinProbability(10), 9.9);
});

test("paiement brut théorique", () => {
  assert.equal(calculatePotentialPayout(10, 2), 20);
});

test("bénéfice net théorique", () => {
  assert.equal(calculateNetProfit(10, 2), 10);
});

test("refuse un multiplicateur inférieur ou égal à 1", () => {
  assert.throws(() => estimateWinProbability(1));
});

test("refuse une mise négative", () => {
  assert.throws(() => calculatePotentialPayout(-5, 2));
});

test("refuse un avantage maison invalide", () => {
  assert.throws(() => estimateWinProbability(2, 100));
});
