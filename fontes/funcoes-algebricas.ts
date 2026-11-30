import { MatematicaErroEmTempoDeExecucao } from "./excecoes";
import { validarInteiro, validarNumero } from "./validacoes";

/**
 * Retorna a constante de Euler elevada ao valor passado por parâmetro.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor A potência a elevar a constante e
 * @returns Valor da constante e elevado à potência
 */
export function exp(_: any, valor: number): number {
  return Math.exp(valor);
}

/**
 * Calcula o logaritmo natural.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Número a ser calculado.
 * @returns O logaritmo do número.
 */
export function logaritmo(_: any, valor: number): number {
  return Math.log(valor);
}

/**
 * Faz a exponenciação de uma base a determinado expoente.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} base O valor da base.
 * @param {number} expoente O valor do expoente.
 * @returns O cálculo da exponenciação.
 */
export function potencia(_: any, base: number, expoente: number): number {
  return Math.pow(base, expoente);
}

/**
 * Gera e retorna um valor aleatório.
 * @returns Valor aleatório
 */
export function aleatorio(): number {
  return Math.random();
}

/**
 * Calcula a raiz quadrada.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número para aplicar a radiciação.
 * @returns O valor da radiciação.
 */
export function raizQuadrada(_: any, valor: number): number {
  if (valor === null || valor === undefined) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Valor para raizQuadrada() inválido.`
    );
  }
  
  return Math.sqrt(valor);
}

/**
 * Calcula a raiz cúbica.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número para aplicar a radiciação.
 * @returns A raiz cúbica do valor.
 */
export function raizCubica(_: any, valor: number): number {
  validarNumero(valor, "raizCubica");

  return Math.cbrt(valor);
}

/**
 * Calcula o logaritmo de base 2.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Número a ser calculado.
 * @returns O logaritmo de base 2 do número.
 */
export function logaritmoBase2(_: any, valor: number): number {
  validarNumero(valor, "logaritmoBase2");

  return Math.log2(valor);
}

/**
 * Calcula o logaritmo de base 10.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Número a ser calculado.
 * @returns O logaritmo de base 10 do número.
 */
export function logaritmoBase10(_: any, valor: number): number {
  validarNumero(valor, "logaritmoBase10");

  return Math.log10(valor);
}

/**
 * Calcula o fatorial de um número inteiro não negativo.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} valor Um número inteiro, maior ou igual a zero.
 * @returns O fatorial do número.
 */
export function fatorial(_: any, valor: number): number {
  validarInteiro(valor, "fatorial");

  if (valor < 0) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Argumento para fatorial() inválido: deve ser maior ou igual a zero.`
    );
  }

  // A partir de 171!, o resultado é infinito: não há por que seguir multiplicando.
  let resultado = 1;
  for (let i = 2; i <= valor && Number.isFinite(resultado); i++) {
    resultado *= i;
  }

  return resultado;
}
