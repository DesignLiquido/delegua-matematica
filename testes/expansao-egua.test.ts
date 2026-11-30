import * as matematica from "../fontes/index";
import { DeleguaModuloMatematica } from "../fontes/delegua-modulo";
import { MatematicaErroEmTempoDeExecucao } from "../fontes/excecoes";

const funcoes: { [nome: string]: any } = matematica;
const modulo: { [nome: string]: any } = DeleguaModuloMatematica;

describe.each([
  ["arredondar", [[4.5, 5], [4.3, 4]]],
  ["arredondarParaCima", [[4.2, 5], [4, 4]]],
  ["absoluto", [[-7, 7], [5, 5]]],
  ["sinal", [[-5, -1], [0, 0], [5, 1]]],
  ["raizCubica", [[27, 3], [-8, -2]]],
  ["logaritmoBase2", [[8, 3]]],
  ["logaritmoBase10", [[100, 2]]],
  ["senoHiperbolico", [[0, 0], [1, Math.sinh(1)]]],
  ["cossenoHiperbolico", [[0, 1], [1, Math.cosh(1)]]],
  ["tangenteHiperbolica", [[0, 0], [1, Math.tanh(1)]]],
  ["fatorial", [[0, 1], [1, 1], [5, 120], [171, Infinity]]],
  ["ehPar", [[4, true], [3, false], [-2, true]]],
  ["ehImpar", [[3, true], [4, false], [-3, true]]],
  ["somatorio", [[[1, 2, 3, 4], 10]]],
  ["produto", [[[2, 3, 4], 24]]],
])("%s", (nome: string, casos: any[]) => {
  it.each(casos)("%j -> %j", (argumento: any, esperado: any) => {
    expect(funcoes[nome](undefined, argumento)).toBe(esperado);
  });

  it.each([null, undefined, "abc", NaN])("atira exceção para %p", (argumento: any) => {
    expect(() => funcoes[nome](undefined, argumento)).toThrow(MatematicaErroEmTempoDeExecucao);
  });

  it("está no manifesto do módulo", () => {
    expect(modulo[nome].funcao).toBe(funcoes[nome]);
    expect(modulo[nome].argumentos).toHaveLength(1);
  });
});

describe("validações específicas", () => {
  it("fatorial não aceita números negativos", () => {
    expect(() => matematica.fatorial(undefined, -1)).toThrow("maior ou igual a zero");
  });

  it.each(["fatorial", "ehPar", "ehImpar"])("%s aceita apenas inteiros", (nome: string) => {
    expect(() => funcoes[nome](undefined, 2.5)).toThrow("inteiro");
  });

  it.each(["somatorio", "produto"])("%s não aceita vetor vazio ou não numérico", (nome: string) => {
    expect(() => funcoes[nome](undefined, [])).toThrow("ao menos um elemento");
    expect(() => funcoes[nome](undefined, [1, "a"])).toThrow("numéricos");
  });
});
