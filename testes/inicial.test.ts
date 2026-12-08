import {
  aprox,
  comprimentoVetor,
  arredondarParaBaixo,
  numeroOcorrencias,
  pontosAleatorios,
} from "../fontes/index";

describe("aprox", () => {
  it("atira exceção se num for nulo", () => {
    expect(() => aprox(undefined, null)).toThrow();
  });

  it("arredonda um número, retornando um número como a realização llvm", () => {
    expect(aprox(undefined, 2.9999999999, 0)).toBe(3);
    expect(aprox(undefined, Math.PI, 2)).toBe(3.14);
    expect(aprox(undefined, 2.5, 0)).toBe(3);
    expect(aprox(undefined, -2.5, 0)).toBe(-3);
    expect(aprox(undefined, 1234.5678, null as any)).toBe(1234.57);
  });

  it("ainda arredonda vetores", () => {
    expect(aprox(undefined, [1.234, 5.678], 1)).toEqual([1.2, 5.7]);
    expect(aprox(undefined, [[1.234], [5.678]], 2)).toEqual([[1.23], [5.68]]);
  });
});

describe("pontosAleatorios", () => {
  it("vetor de pontos aleatórios", () => {
    const pontos = pontosAleatorios(undefined, 10);
    expect(pontos).toHaveLength(10);
    for (const ponto of pontos) expect(typeof ponto).toBe("number");
  });
});

describe("numeroOcorrencias", () => {
  it("verifica o número de ocorrências de um número dentro de uma lista", () => {
    expect(numeroOcorrencias(undefined, [10, 20, 55, 15, 25, 10], 10)).toEqual(
      2
    );
  });
});

describe("comprimentoVetor", () => {
  it("calcula o comprimento do vetor", () => {
    expect(comprimentoVetor(undefined, [1, 2, 3, 4, 5])).toEqual(5);
  });
});

describe("minimoAproximado", () => {
  it("calcula o comprimento do vetor", () => {
    expect(arredondarParaBaixo(undefined, 10.2)).toEqual(10);
  });
});
