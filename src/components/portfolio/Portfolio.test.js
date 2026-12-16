import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Portfolio, { rolarParaHash } from "./Portfolio";
import { info } from "../../info/Info";
import conteudo from "../../info/conteudo.json";

// Contrato com o catálogo: estes ids são usados em links de fora (P-18).
// veterinaria-tamires e jb-imobiliaria saíram do contrato em 14/12/2026 (sites fora do ar, ocultos no JSON).
const IDS_DO_CONTRATO = [
  "catalogo-servicos",
  "landing-page",
  "blog",
  "dashboard",
  "tais",
  "noite-a-dois",
  "next-movies",
];

// Só posts publicados (lista do briefing P-20261128-18).
const POSTS_PUBLICADOS = [
  "monolito-ou-dois-repositorios-por-que-separei-front-e-back-do-zero",
  "do-zero-ao-ar-dns-versionamento-deploy",
  "blog-rapido-e-seguro-auditoria-e-roteiro-de-monitoramento",
  "dashboards-com-ia-checklist-seguranca-ux",
  "de-dev-a-gestor-de-trafego-como-o-codigo-virou-minha-maior-vantagem-no-marketing",
];

const SERVICOS = ["trafego", "tagueamento", "performance", "seo-geo", "gmb", "dashboard", "follow-up", "reativacao", "catalogo"];

function renderPortfolio(rota = "/portfolio") {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[rota]}>
        <Portfolio />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("ids dos cartões", () => {
  test("todo id do contrato existe, sem repetição", () => {
    const ids = info.portfolio.map((p) => p.id);
    IDS_DO_CONTRATO.forEach((id) => expect(ids).toContain(id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("cada cartão renderizado leva o id no DOM", () => {
    renderPortfolio();
    IDS_DO_CONTRATO.forEach((id) => expect(document.getElementById(id)).not.toBeNull());
  });
});

describe("rolarParaHash", () => {
  test("rola até o elemento do hash", () => {
    const el = document.createElement("div");
    el.id = "blog";
    el.scrollIntoView = jest.fn();
    document.body.appendChild(el);
    expect(rolarParaHash("#blog")).toBe(true);
    expect(el.scrollIntoView).toHaveBeenCalled();
    el.remove();
  });

  test("hash vazio ou inexistente não faz nada", () => {
    expect(rolarParaHash("")).toBe(false);
    expect(rolarParaHash("#nao-existe")).toBe(false);
  });
});

describe("novos cartões", () => {
  test("catálogo e landing page têm link no ar, sem UTM", () => {
    const cat = info.portfolio.find((p) => p.id === "catalogo-servicos");
    const lp = info.portfolio.find((p) => p.id === "landing-page");
    expect(cat.live).toBe("https://servicos.marck0101.com.br");
    expect(lp.live).toBe("https://lp.marck0101.com.br");
    renderPortfolio();
    expect(screen.getAllByText(/Ver o projeto no ar/).length).toBeGreaterThanOrEqual(2);
  });

  test("textos públicos novos não trazem R$ nem porte de negócio", () => {
    const novos = info.portfolio.filter((p) => ["catalogo-servicos", "landing-page", "blog"].includes(p.id));
    const texto = JSON.stringify(novos);
    expect(texto).not.toMatch(/R\$/);
    expect(texto).not.toMatch(/pequen|grande|PME/i);
  });
});

describe("links novos", () => {
  const hrefs = [
    ...info.portfolio.flatMap((p) => (p.comoFoi || []).map((c) => c.href)),
    ...Object.values(conteudo.services).flatMap((s) => (s.catalogo ? s.catalogo.items.map((c) => c.href) : [])),
  ];

  test("não há UTM em link interno entre os domínios", () => {
    hrefs.forEach((h) => expect(h).not.toMatch(/utm_/));
  });

  test("Como foi feito só aponta para posts publicados", () => {
    const posts = info.portfolio.flatMap((p) => (p.comoFoi || []).map((c) => c.href));
    expect(posts.length).toBe(5); // 4 + o relato do caso da medição
    posts.forEach((h) => {
      const slug = h.replace("https://blog.marck0101.com.br/blog/", "");
      expect(POSTS_PUBLICADOS).toContain(slug);
    });
  });

  test("páginas de serviço apontam para serviços válidos do catálogo", () => {
    const itens = Object.values(conteudo.services).flatMap((s) => (s.catalogo ? s.catalogo.items : []));
    expect(itens.length).toBeGreaterThan(0);
    itens.forEach((c) => {
      const slug = c.href.replace("https://servicos.marck0101.com.br/servicos/", "");
      expect(SERVICOS).toContain(slug);
    });
  });
});

describe("sprint 14/12/2026", () => {
  test("projetos fora do ar não aparecem", () => {
    const ids = info.portfolio.map((p) => p.id);
    expect(ids).not.toContain("jb-imobiliaria");
    expect(ids).not.toContain("veterinaria-tamires");
  });

  test("Noite a Dois e Next Movies ficam na seção Projetos pessoais, depois dos trabalhos", () => {
    renderPortfolio();
    const secao = document.getElementById("projetos-pessoais").closest("section");
    expect(secao.querySelector("#noite-a-dois")).not.toBeNull();
    expect(secao.querySelector("#next-movies")).not.toBeNull();
    expect(secao.querySelector("#blog")).toBeNull();
    const blog = document.getElementById("blog");
    expect(blog.compareDocumentPosition(secao) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe("caso: o blog que ficou lento por causa da medição", () => {
  const caso = info.portfolio.find((p) => p.id === "caso-blog-lento-medicao");

  test("aparece na página, marcado como projeto próprio", () => {
    expect(caso).toBeDefined();
    renderPortfolio();
    const el = document.getElementById("caso-blog-lento-medicao");
    expect(el).not.toBeNull();
    expect(el.textContent).toMatch(/Projeto próprio/);
    expect(el.textContent).toMatch(/O blog que ficou lento por causa da medição/);
    expect(el.closest("section").querySelector("#projetos-pessoais")).not.toBeNull();
  });

  test("traz os números permitidos e a fonte, em fonte mono", () => {
    renderPortfolio();
    const el = document.getElementById("caso-blog-lento-medicao");
    ["27/10/2026", "28/10/2026", "09/11/2026", "nota 53", "7,6 s", "7,1 s", "2,5 s", "nota 94", "99 no computador"].forEach((t) =>
      expect(el.textContent).toContain(t)
    );
    expect(el.textContent).toMatch(/Fonte: PageSpeed Insights, página \/blog/);
    expect(el.querySelectorAll(".dado").length).toBeGreaterThanOrEqual(8);
  });

  test("não usa números sem fonte confirmada (3,8 s e 80 no computador)", () => {
    const texto = JSON.stringify(caso);
    expect(texto).not.toMatch(/3,8/);
    expect(texto).not.toMatch(/\b80\b/);
    expect(texto).not.toMatch(/R\$/);
  });

  test("linka o relato no blog, sem UTM", () => {
    expect(caso.comoFoi[0].href).toBe(
      "https://blog.marck0101.com.br/blog/blog-rapido-e-seguro-auditoria-e-roteiro-de-monitoramento"
    );
    renderPortfolio();
    expect(document.querySelector('#caso-blog-lento-medicao a[href$="roteiro-de-monitoramento"]')).not.toBeNull();
  });
});
