function calcularIMC(peso, altura) {
  if (!peso || !altura) {
    return "Preencha todos os campos antes de calcular.";
  }
  if (peso <= 0 || altura <= 0) {
    return "Valores inválidos. Insira números positivos.";
  }

  const imc = peso / (altura * altura);

  if (imc < 18.5) return `IMC = ${imc.toFixed(2)} → Classificação: Abaixo do peso`;
  if (imc < 25) return `IMC = ${imc.toFixed(2)} → Classificação: Peso normal`;
  if (imc < 30) return `IMC = ${imc.toFixed(2)} → Classificação: Sobrepeso`;
  if (imc < 35) return `IMC = ${imc.toFixed(2)} → Classificação: Obesidade Grau I`;
  if (imc < 40) return `IMC = ${imc.toFixed(2)} → Classificação: Obesidade Grau II`;
  return `IMC = ${imc.toFixed(2)} → Classificação: Obesidade Grau III (mórbida)`;
}


module.exports = calcularIMC;
