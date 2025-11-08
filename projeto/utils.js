/**
 * gera um número inteiro aleatório dentro de um intervalo.
 * @param {number} min - o valor mínimo (inclusive).
 * @param {number} max - o valor máximo (inclusive).
 * @returns {number} um número inteiro aleatório entre min e max.
 */
export function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}