const calcularIMC = require("./Imc");

describe("Testes do cálculo de IMC – NutriVitta", () => {

  test("CT01 - Deve calcular IMC corretamente (Peso normal)", () => {
    expect(calcularIMC(70, 1.75)).toBe("IMC = 22.86 → Classificação: Peso normal");
  });

  test("CT02 - Deve classificar como Abaixo do peso", () => {
    expect(calcularIMC(50, 1.80)).toBe("IMC = 15.43 → Classificação: Abaixo do peso");
  });

  test("CT03 - Deve classificar como Sobrepeso", () => {
    expect(calcularIMC(85, 1.75)).toBe("IMC = 27.76 → Classificação: Sobrepeso");
  });

  test("CT04 - Deve classificar como Obesidade Grau I", () => {
    expect(calcularIMC(95, 1.70)).toBe("IMC = 32.87 → Classificação: Obesidade Grau I");
  });

  test("CT05 - Deve classificar como Obesidade Grau II", () => {
    expect(calcularIMC(110, 1.70)).toBe("IMC = 38.06 → Classificação: Obesidade Grau II");
  });

  test("CT06 - Deve classificar como Obesidade Grau III (mórbida)", () => {
    expect(calcularIMC(120, 1.60)).toBe("IMC = 46.87 → Classificação: Obesidade Grau III (mórbida)");
  });

  test("CT07 - Deve retornar erro para campos vazios", () => {
    expect(calcularIMC()).toBe("Preencha todos os campos antes de calcular.");
  });

  test("CT08 - Deve retornar erro para valores negativos", () => {
    expect(calcularIMC(-70, 1.75)).toBe("Valores inválidos. Insira números positivos.");
  });


});
