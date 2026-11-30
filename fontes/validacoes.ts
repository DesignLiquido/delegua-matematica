import { MatematicaErroEmTempoDeExecucao } from "./excecoes";

/**
 * Atira exceção se o valor não for um número.
 * @param {any} valor O valor a ser validado.
 * @param {string} nomeFuncao O nome da função, para a mensagem de erro.
 */
export function validarNumero(valor: any, nomeFuncao: string): void {
  if (typeof valor !== "number" || isNaN(valor)) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Argumento para ${nomeFuncao}() inválido: deve ser um número.`
    );
  }
}

/**
 * Atira exceção se o valor não for um número inteiro.
 * @param {any} valor O valor a ser validado.
 * @param {string} nomeFuncao O nome da função, para a mensagem de erro.
 */
export function validarInteiro(valor: any, nomeFuncao: string): void {
  if (!Number.isInteger(valor)) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Argumento para ${nomeFuncao}() inválido: deve ser um número inteiro.`
    );
  }
}

/**
 * Atira exceção se o valor não for um vetor de números, com ao menos um elemento.
 * @param {any} vetor O valor a ser validado.
 * @param {string} nomeFuncao O nome da função, para a mensagem de erro.
 */
export function validarVetorNumerico(vetor: any, nomeFuncao: string): void {
  if (!Array.isArray(vetor) || vetor.length === 0) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Argumento para ${nomeFuncao}() inválido: deve ser um vetor com ao menos um elemento.`
    );
  }

  if (vetor.some((elemento) => typeof elemento !== "number" || isNaN(elemento))) {
    throw new MatematicaErroEmTempoDeExecucao(
      undefined,
      `Argumento para ${nomeFuncao}() inválido: todos os elementos do vetor devem ser numéricos.`
    );
  }
}
