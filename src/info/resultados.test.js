import conteudo from "./conteudo.json";

// Decisão D3 (26/12/2026): o caso de turismo (ROAS de ~35x, CPA de R$ 3,70) fica fora do site
// até o Marcos confirmar de qual conta o número veio e se pode ser divulgado.
test("o conteúdo público não cita o ROAS de ~35x nem o CPA de R$ 3,70", () => {
  const texto = JSON.stringify(conteudo);
  expect(texto).not.toMatch(/35\s*x/i);
  expect(texto).not.toMatch(/3,70/);
});

test("o bloco de resultados continua com os outros casos", () => {
  const servicos = JSON.stringify(conteudo);
  expect(servicos).toMatch(/ROAS de 17x a 18,7x/);
  expect(servicos).toMatch(/ROAS global de 7,4x/);
});
