// Limites de SEO (varredura de 06/12/2026): o Google corta o título em ~60
// caracteres e a description em ~160. Vale para as 5 rotas geradas pelo pós-build.
import fs from "fs";
import path from "path";
import conteudo from "./conteudo.json";

const paginas = [
  ...Object.values(conteudo.paginas).map((p) => ({ path: p.path, titulo: p.titulo, descricao: p.descricao })),
  { path: "/gestor-de-trafego", titulo: conteudo.services.trafego.seoTitle, descricao: conteudo.services.trafego.seoDescription },
  { path: "/programador", titulo: conteudo.services.programador.seoTitle, descricao: conteudo.services.programador.seoDescription },
];

describe("title e description dentro do limite", () => {
  test.each(paginas)("$path", ({ titulo, descricao }) => {
    expect(titulo.length).toBeGreaterThan(0);
    expect(titulo.length).toBeLessThanOrEqual(60);
    expect(descricao.length).toBeGreaterThan(0);
    expect(descricao.length).toBeLessThanOrEqual(160);
  });

  test("títulos e descriptions não se repetem entre rotas", () => {
    expect(new Set(paginas.map((p) => p.titulo)).size).toBe(paginas.length);
    expect(new Set(paginas.map((p) => p.descricao)).size).toBe(paginas.length);
  });

  test("o <title> estático do index.html é o mesmo da home", () => {
    const html = fs.readFileSync(path.resolve(__dirname, "..", "..", "public", "index.html"), "utf8");
    expect(html).toContain(`<title>${conteudo.paginas.inicio.titulo}</title>`);
  });
});
