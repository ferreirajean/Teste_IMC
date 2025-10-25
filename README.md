# Teste de Software IMC – NutriVitta

## Visão Geral
Este projeto contém os testes para o **software de cálculo de IMC** da NutriVitta.  
A **Testful**, empresa especializada em testes de software, foi contratada para garantir a **integridade, confiabilidade e consistência** dos cálculos realizados pelo sistema.

O software calcula o **Índice de Massa Corporal (IMC)** dos clientes e classifica os resultados de acordo com padrões internacionais (Fonte: Abeso, "Quadro 1 - Classificação do IMC", 2017).

---

## Objetivo
Garantir que o software:

- Calcule o IMC corretamente usando a fórmula:

\[
IMC = \frac{peso \ (kg)}{altura^2 \ (m^2)}
\]

- Classifique o IMC conforme a tabela oficial.
- Trate adequadamente entradas inválidas (altura igual a zero, peso negativo, etc.).

---

## Escopo dos Testes
1. **Cálculo do IMC**
   - Testar diferentes combinações de peso e altura.
   - Verificar precisão do cálculo.

2. **Classificação do IMC**
   - Confirmar que cada resultado corresponde à tabela oficial (baixo peso, peso normal, sobrepeso, obesidade).

3. **Validação de Entradas**
   - Testar tratamento de dados inválidos.
   - Garantir mensagens de erro claras.

---

## Critérios de Aceitação
O teste será considerado bem-sucedido se:

- O IMC for calculado corretamente.
- A classificação estiver correta.
- Entradas inválidas retornarem mensagens de erro apropriadas.

---

## Estrutura do Caso de Teste
Cada caso de teste inclui:

- **ID do Caso de Teste:** identificador único.
- **Descrição:** objetivo do teste.
- **Pré-condições:** requisitos antes da execução.
- **Passos para Execução:** instruções detalhadas.
- **Dados de Teste:** exemplos de peso e altura.
- **Resultado Esperado:** IMC calculado e classificação.
- **Resultado Obtido:** registrado após execução.
- **Status:** Passou/Falhou.

---

## Considerações Finais
Este projeto assegura que o software de cálculo de IMC da NutriVitta funcione de forma **precisa, confiável e segura**, fornecendo resultados corretos e consistentes para avaliação nutricional.
