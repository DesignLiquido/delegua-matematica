import { validarInteiro, validarNumero } from "./validacoes";

/**
 * Arredondamento como o da realização llvm: `round(x * 10^casas) / 10^casas`, com metades
 * arredondadas para longe do zero.
 */
function arredondarCasas(x: number, casasDecimais: number): number {
  const fator = Math.pow(10, casasDecimais);
  const escalado = x * fator;
  return (Math.sign(escalado) * Math.round(Math.abs(escalado))) / fator;
}

/**
 * Aproximação de valores.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} x Um valor a ser arredondado. No node, também aceita vetores de uma ou duas dimensões.
 * @param {number} casasDecimais O número de casas decimais (2, se omitido).
 * @returns O arredondamento do valor: um número, como na realização llvm, ou o vetor arredondado.
 */
export function aprox(_: any, x: any, casasDecimais?: number): any {
  if (casasDecimais == undefined) {
    casasDecimais = 2;
  }
  
  if (typeof x == "number") {
    return arredondarCasas(x, casasDecimais);
  }

  if (x[0].length == undefined) {
    // Vetor de 1 dimensão
    for (let i = 0; i < x.length; i++) {
      x[i] = arredondarCasas(x[i], casasDecimais);
    }
    return x;
  }

  for (let i = 0; i < x.length; i++) {
    // Vetor de 2 dimensões
    for (let j = 0; j < x[0].length; j++) {
      x[i][j] = arredondarCasas(x[i][j], casasDecimais);
    }
  }

  return x;
}

/**
 * Cria um vetor de números aleatórios.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} numeroPontos O número de pontos aleatórios a ser gerado.
 * @returns O vetor de números aleatórios.
 */
export function pontosAleatorios(_: any, numeroPontos: number): any {
  let ex = 0;
  const x = [];
  x[0] = 100;
  for (let i = 1; i < numeroPontos; i++) {
    x[i] = ex + x[i - 1] + Math.random() * 2 - 1;
  }

  return aprox(_, x, 2);
}

//
/**
 * Arredonda o número passado por parâmetro para baixo.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor O valor a ser arredondado.
 * @returns O valor arredondado para baixo, como um número inteiro.
 */
export function arredondarParaBaixo(_: any, valor: number): number {
  return Math.floor(valor);
}

/**
 * Arredonda um número para o inteiro mais próximo.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor O valor a ser arredondado.
 * @returns O inteiro mais próximo.
 */
export function arredondar(_: any, valor: number): number {
  validarNumero(valor, "arredondar");

  return Math.round(valor);
}

/**
 * Arredonda o número passado por parâmetro para cima.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor O valor a ser arredondado.
 * @returns O menor inteiro maior ou igual ao valor.
 */
export function arredondarParaCima(_: any, valor: number): number {
  validarNumero(valor, "arredondarParaCima");

  return Math.ceil(valor);
}

/**
 * Calcula o valor absoluto de um número.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número.
 * @returns O valor absoluto (sem sinal).
 */
export function absoluto(_: any, valor: number): number {
  validarNumero(valor, "absoluto");

  return Math.abs(valor);
}

/**
 * Obtém o sinal de um número.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número.
 * @returns -1 se negativo, 0 se zero, 1 se positivo.
 */
export function sinal(_: any, valor: number): number {
  validarNumero(valor, "sinal");

  return Math.sign(valor);
}

/**
 * Verifica se um número inteiro é par.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número inteiro.
 * @returns Verdadeiro se o número for par.
 */
export function ehPar(_: any, valor: number): boolean {
  validarInteiro(valor, "ehPar");

  return valor % 2 === 0;
}

/**
 * Verifica se um número inteiro é ímpar.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número inteiro.
 * @returns Verdadeiro se o número for ímpar.
 */
export function ehImpar(_: any, valor: number): boolean {
  validarInteiro(valor, "ehImpar");

  return valor % 2 !== 0;
}
