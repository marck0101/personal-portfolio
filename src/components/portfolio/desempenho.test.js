import React from "react";
import fs from "fs";
import path from "path";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Portfolio from "./Portfolio";
import { info } from "../../info/Info";

// Lighthouse celular (06/12/2026): o LCP de /portfolio é a imagem do 1º cartão e as capas em PNG
// somavam ~2,4 MB. Estes testes travam a regressão.

function renderPortfolio() {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/portfolio"]}>
        <Portfolio />
      </MemoryRouter>
    </HelmetProvider>
  );
}

test("toda <img> do portfólio tem width e height (sem salto de layout)", () => {
  const { container } = renderPortfolio();
  const imgs = [...container.querySelectorAll("img")];
  expect(imgs.length).toBeGreaterThan(0);
  imgs.forEach((img) => {
    expect(img.getAttribute("width")).toMatch(/^\d+$/);
    expect(img.getAttribute("height")).toMatch(/^\d+$/);
  });
});

test("só a 1ª imagem (LCP) carrega já, com prioridade; as demais ficam lazy", () => {
  const { container } = renderPortfolio();
  const [primeira, ...resto] = container.querySelectorAll("img");
  expect(primeira.getAttribute("loading")).toBe("eager");
  expect(primeira.getAttribute("fetchpriority")).toBe("high");
  resto.forEach((img) => {
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.hasAttribute("fetchpriority")).toBe(false);
  });
});

test("capas do portfólio em WebP e com no máximo 150 KB cada", () => {
  const capas = info.portfolio.map((p) => p.image).filter(Boolean);
  expect(capas.length).toBeGreaterThan(0);
  capas.forEach((capa) => {
    const nome = path.basename(String(capa));
    expect(nome).toMatch(/\.webp$/);
    const arquivo = path.join(__dirname, "..", "..", "img", nome);
    expect(fs.statSync(arquivo).size).toBeLessThanOrEqual(150 * 1024);
  });
});
