import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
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
  "site-arquitetura",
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
    expect(posts.length).toBe(3);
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

describe("cliente sem nome (19/12/2026)", () => {
  test("nome e endereço da cliente não aparecem no conteúdo do site", () => {
    expect(JSON.stringify(conteudo)).not.toMatch(/taismuller|regina|m[uü]ller/i);
  });

  test("o cartão explica a falta de link e mostra o print sem o nome", () => {
    renderPortfolio();
    const card = document.getElementById("site-arquitetura");
    expect(card.textContent).toContain("Projeto no ar. Nome e link só com autorização da cliente.");
    expect(card.querySelector("h2").textContent).toBe("Site de escritório de arquitetura");
    const img = card.querySelector("img");
    expect(img).not.toBeNull();
    // print cortado: 1350x645 menos os 68 px do topo, onde aparecia o nome
    expect(img.getAttribute("width")).toBe("559");
    expect(img.getAttribute("height")).toBe(String(Math.round((559 * 577) / 1350)));
    expect(card.querySelector("a")).toBeNull();
  });

  test("o cartão de arquitetura conta como no ar, mesmo sem link", () => {
    const arq = info.portfolio.find((p) => p.id === "site-arquitetura");
    expect(arq.noAr).toBe(true);
    expect(arq.live).toBeUndefined();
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

describe("caderno de testes (17/12/2026)", () => {
  test("todo projeto visível tem bilhete curto e giro de até 1,6 grau", () => {
    info.portfolio.forEach((p) => {
      expect(typeof p.nota).toBe("string");
      expect(p.nota.length).toBeLessThanOrEqual(90);
      expect(p.nota).not.toMatch(/R\$/);
      expect(Math.abs(p.giro)).toBeLessThanOrEqual(1.6);
    });
  });

  test("sem 'fig.' nos cartões (BRAND.md: só em PDF impresso)", () => {
    const { container } = renderPortfolio();
    container.querySelectorAll("article").forEach((a) => expect(a.textContent).not.toMatch(/fig\. \d/));
  });

  test("índice segue a ordem dos cartões e aponta para cada id", () => {
    renderPortfolio();
    const links = [...screen.getByRole("navigation", { name: "Na mesa agora" }).querySelectorAll("a")];
    const cartoes = [...document.querySelectorAll("article")].map((a) => `#${a.id}`);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(cartoes);
  });

  test("dado principal conta os projetos no ar (campo noAr)", () => {
    renderPortfolio();
    const noAr = info.portfolio.filter((p) => p.noAr).length;
    expect(noAr).toBe(6);
    expect(screen.getByText(`${noAr} de ${info.portfolio.length}`)).not.toBeNull();
  });

  test("Arrumar a mesa alterna e avisa o estado", () => {
    renderPortfolio();
    const botao = screen.getByRole("button", { name: "Arrumar a mesa" });
    expect(botao.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(botao);
    expect(screen.getByRole("button", { name: "Bagunçar a mesa" }).getAttribute("aria-pressed")).toBe("true");
  });
});

describe("ajustes de 22/12/2026", () => {
  const PROPORCOES = {
    "catalogo-servicos": [16, 10],
    "landing-page": [16, 10],
    "site-arquitetura": [1350, 577],
    dashboard: [1350, 589],
    blog: [1029, 606],
    "noite-a-dois": [16, 9],
    "next-movies": [16, 9],
  };

  test("cada print usa a própria proporção, com width e height iguais a ela", () => {
    renderPortfolio();
    Object.entries(PROPORCOES).forEach(([id, [w, h]]) => {
      const img = document.getElementById(id).querySelector("img");
      expect(img.getAttribute("height")).toBe(String(Math.round((559 * h) / w)));
      expect(img.closest("div").style.getPropertyValue("--proporcao")).toBe(`${w} / ${h}`);
    });
  });

  test("índice com um nome curto por projeto", () => {
    renderPortfolio();
    const nomes = Array.from(document.querySelectorAll("nav ol li a")).map((a) => a.children[1].textContent);
    expect(nomes).toEqual([
      "Catálogo de serviços",
      "Landing page",
      "Escritório de arquitetura",
      "Dashboard de Marketing",
      "Blog",
      "Noite a Dois",
      "Next Movies",
    ]);
  });

  test("a fita de cada cartão fica na posição do desenho", () => {
    renderPortfolio();
    const pos = (id) => {
      const st = document.getElementById(id).querySelector("img").closest("div").style;
      return [st.getPropertyValue("--fita-esq"), st.getPropertyValue("--fita-dir")];
    };
    expect(pos("catalogo-servicos")).toEqual(["38px", ""]);
    expect(pos("landing-page")).toEqual(["auto", "44px"]);
    expect(pos("site-arquitetura")).toEqual(["52%", ""]);
    expect(pos("blog")).toEqual(["auto", "60px"]);
  });

  test("destaques não repetem o bilhete", () => {
    info.portfolio.forEach((p) => {
      (p.destaques || []).forEach((d) => {
        if (p.nota) expect(p.nota.toLowerCase()).not.toContain(d.toLowerCase().slice(0, 30));
      });
    });
    const cat = info.portfolio.find((p) => p.id === "catalogo-servicos");
    expect(cat.destaques.join(" ")).not.toMatch(/Compartilhar/);
  });
});
