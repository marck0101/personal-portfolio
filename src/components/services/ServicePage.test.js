import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ServicePage from "./ServicePage";
import { info } from "../../info/Info";

const NUMERO = "5555996337049";

function renderizar(service) {
  return render(
    <HelmetProvider>
      <MemoryRouter>
        <ServicePage service={service} />
      </MemoryRouter>
    </HelmetProvider>
  );
}

const texto = (href) => new URL(href).searchParams.get("text");

beforeEach(() => {
  localStorage.clear();
  window.dataLayer = [];
});

describe.each([
  ["trafego", "servico_trafego", "site-trafego-topo", "site-trafego-fim"],
  ["programador", "servico_programador", "site-programador-topo", "site-programador-fim"],
])("/%s", (chave, pageType, refTopo, refFim) => {
  const service = info.services[chave];

  test("o pedido de pré-diagnóstico fica no cabeçalho, como único botão primário do bloco", () => {
    const { container } = renderizar(service);
    const header = container.querySelector("header.cabecalho");
    const primarios = header.querySelectorAll(".btn-primario");
    expect(primarios).toHaveLength(1);
    expect(primarios[0].textContent).toContain("pré-diagnóstico gratuito");
    // vem antes do conteúdo da página (seções e bloco final)
    expect(header.compareDocumentPosition(container.querySelector("section")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test("WhatsApp do topo e do fim com o número e o ref da página", () => {
    const { container } = renderizar(service);
    const topo = container.querySelector("header .btn-primario");
    const fim = container.querySelector(`a[data-contato="${chave}-fim"]`);
    expect(topo.href.startsWith(`https://wa.me/${NUMERO}?text=`)).toBe(true);
    expect(fim.href.startsWith(`https://wa.me/${NUMERO}?text=`)).toBe(true);
    expect(texto(topo.href)).toMatch(new RegExp(`^Olá! Vim pelo site marck0101\\.com\\.br \\(ref: ${refTopo}\\)\\. Quero o pré-diagnóstico gratuito`));
    expect(texto(fim.href)).toContain(`(ref: ${refFim}).`);
  });

  test("com consentimento, o clique empurra whatsapp_click e contact", () => {
    localStorage.setItem("cookieConsent", "all");
    const { container } = renderizar(service);
    fireEvent.click(container.querySelector("header .btn-primario"));
    expect(window.dataLayer).toEqual([
      { event: "whatsapp_click", link_location: "hero", page_type: pageType, ref: refTopo },
      { event: "contact", method: "whatsapp", link_location: "hero", page_type: pageType, ref: refTopo },
    ]);
  });

  test("e-mail e LinkedIn do fim empurram contact com o método", () => {
    localStorage.setItem("cookieConsent", "all");
    const { container } = renderizar(service);
    fireEvent.click(container.querySelector('a[href^="mailto:"]'));
    fireEvent.click(container.querySelector('a[href*="linkedin.com"]'));
    expect(window.dataLayer).toEqual([
      { event: "contact", method: "email", link_location: "cta_final", page_type: pageType, ref: refFim },
      { event: "contact", method: "linkedin", link_location: "cta_final", page_type: pageType, ref: refFim },
    ]);
  });

  test.each([[null], ["essential"]])("sem 'Aceitar todos' (%s) nada vai para o dataLayer", (consent) => {
    if (consent) localStorage.setItem("cookieConsent", consent);
    const { container } = renderizar(service);
    fireEvent.click(container.querySelector("header .btn-primario"));
    fireEvent.click(container.querySelector('a[href^="mailto:"]'));
    expect(window.dataLayer).toEqual([]);
  });
});
