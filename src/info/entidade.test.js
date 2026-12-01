// Trava a entidade única (P-20261201-09): o JSON-LD do portfólio precisa trazer a mesma pessoa e o
// mesmo negócio dos outros 3 sites. Roda no `npm test` (react-scripts test).
import fs from "fs";
import path from "path";
import conteudo from "./conteudo.json";

const entidade = require("../../scripts/entidade");

const RAIZ = path.resolve(__dirname, "..", "..");

// JSON-LD estático do <head> (public/index.html): vale para todas as rotas
function grafoEstatico() {
  const html = fs.readFileSync(path.join(RAIZ, "public", "index.html"), "utf8");
  const blocos = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  expect(blocos.length).toBeGreaterThan(0);
  return blocos.flatMap((b) => {
    const json = JSON.parse(b[1]); // JSON inválido quebra aqui
    return json["@graph"] || [json];
  });
}

// O que o pós-build acrescenta em cada rota de serviço
const servicos = [
  entidade.servicoSchema(conteudo.services.trafego, "Gestão de tráfego pago"),
  entidade.servicoSchema(conteudo.services.programador, "Desenvolvimento web"),
];

describe("entidade única do portfólio", () => {
  test("constantes: @ids no domínio raiz, telefone do WhatsApp e texto de área exato", () => {
    expect(entidade.PERSON_ID).toBe("https://marck0101.com.br/#person");
    expect(entidade.NEGOCIO_ID).toBe("https://marck0101.com.br/#negocio");
    expect(entidade.NEGOCIO_TELEFONE).toBe("+5555996337049");
    expect(entidade.NEGOCIO_TELEFONE).toBe(`+${conteudo.whatsapp}`);
    expect(entidade.AREA_ATUACAO_TEXTO).toBe("Santa Rosa/RS e região noroeste, atendimento em todo o Brasil");
  });

  test("negócio estático do index.html: um só, igual à entidade, sem address, areaServed com 3 itens", () => {
    const negocios = grafoEstatico().filter((n) => n["@type"] === "ProfessionalService");
    expect(negocios).toHaveLength(1);
    const n = negocios[0];
    expect(n).toEqual(JSON.parse(JSON.stringify(entidade.NEGOCIO)));
    expect(n["@id"]).toBe("https://marck0101.com.br/#negocio");
    expect(n).not.toHaveProperty("address");
    expect(n.telephone).toBe(entidade.NEGOCIO_TELEFONE);
    expect(n.areaServed).toHaveLength(3);
    expect(n.founder).toEqual({ "@id": "https://marck0101.com.br/#person" });
  });

  test("pessoa estática do index.html: @id e sameAs padrão", () => {
    const pessoa = grafoEstatico().find((n) => n["@type"] === "Person");
    expect(pessoa["@id"]).toBe(entidade.PERSON_ID);
    expect(pessoa.sameAs).toEqual(entidade.PESSOA_SAME_AS);
    expect(pessoa.sameAs).toContain("https://marck0101.com.br/");
  });

  test("todo Service (index.html e rotas de serviço) tem provider #negocio e areaServed", () => {
    const todos = [...grafoEstatico(), ...servicos].filter((n) => n["@type"] === "Service");
    expect(todos.length).toBeGreaterThanOrEqual(2);
    for (const s of todos) expect(s.provider).toEqual({ "@id": entidade.NEGOCIO_ID });
    for (const s of servicos) expect(s.areaServed).toEqual(entidade.AREA_SERVIDA);
  });

  test("Perfil da Empresa vazio não entra no sameAs", () => {
    if (entidade.PERFIL_EMPRESA_URL === "") {
      expect(entidade.NEGOCIO).not.toHaveProperty("sameAs");
      expect(entidade.PESSOA_SAME_AS.every(Boolean)).toBe(true);
    }
  });

  test("rodapé usa o texto exato da área de atuação", () => {
    const footer = fs.readFileSync(path.join(RAIZ, "src", "components", "Footer.js"), "utf8");
    expect(footer).toContain("info.areaAtuacao");
    expect(conteudo.areaAtuacao).toBe(entidade.AREA_ATUACAO_TEXTO);
  });
});
