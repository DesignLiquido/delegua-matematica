import { validarVetorNumerico } from "./validacoes";

/**
 * Retorna o comprimento de um vetor.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {any[]} vetor Um vetor de itens quaisquer.
 * @returns O comprimento do vetor.
 */
export function comprimentoVetor(_: any, vetor: Array<any>): number {
  return vetor.length;
}

/**
 * Conta quantas vezes um determinado valor aparece em um vetor.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {qualquer[]} vetor Vetor de elementos
 * @param {qualquer} valor Valor a ser encontrado no vetor
 * @returns Valor inteiro, com o número de vezes que `valor` foi encontrado em `vetor`.
 */
export function numeroOcorrencias(
  _: any,
  vetor: Array<any>,
  valor: number
): number {
  return vetor.filter((v) => v === valor).length;
}

/**
 * Calcula a soma de todos os elementos de um vetor.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number[]} vetor Um vetor de números.
 * @returns A soma de todos os elementos.
 */
export function somatorio(_: any, vetor: Array<number>): number {
  validarVetorNumerico(vetor, "somatorio");

  return vetor.reduce((acumulador, atual) => acumulador + atual, 0);
}

/**
 * Calcula o produto de todos os elementos de um vetor.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number[]} vetor Um vetor de números.
 * @returns O produto de todos os elementos.
 */
export function produto(_: any, vetor: Array<number>): number {
  validarVetorNumerico(vetor, "produto");

  return vetor.reduce((acumulador, atual) => acumulador * atual, 1);
}
