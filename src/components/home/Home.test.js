import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./Home";

const SLUGS_DO_BLOG = ["dashboards-e-bi", "site-rapido-e-encontravel", "trafego-pago-medido", "seguranca-na-diretoria", "engenharia-no-marketing"];

test("a home linka os temas do blog, sem UTM", () => {
  const { container } = render(
    <HelmetProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </HelmetProvider>
  );
  const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href")).filter((h) => h.includes("/temas/"));
  expect(hrefs.length).toBeGreaterThan(0);
  hrefs.forEach((h) => {
    expect(h).toMatch(/^https:\/\/blog\.marck0101\.com\.br\/temas\//);
    expect(h).not.toContain("utm_");
    expect(SLUGS_DO_BLOG).toContain(h.split("/temas/")[1]);
  });
});

describe("contato na home", () => {
  const renderizar = () =>
    render(
      <HelmetProvider>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

  beforeEach(() => {
    localStorage.clear();
    window.dataLayer = [];
  });

  test("'Quer conversar' vai para o WhatsApp do pré-diagnóstico, com o e-mail como alternativa", () => {
    const { container, getByText } = renderizar();
    const item = getByText(/Quer conversar sobre o seu caso\?/).closest("a");
    expect(item.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/5555996337049\?text=/);
    expect(new URL(item.href).searchParams.get("text")).toContain("(ref: site-home). Quero o pré-diagnóstico gratuito");
    const email = container.querySelector('a[href^="mailto:"]');
    expect(email).not.toBeNull();
    expect(email.textContent).toBe("marck.mhc@gmail.com");
  });

  test("cliques empurram os eventos só com consentimento", () => {
    const { container, getByText, getByLabelText } = renderizar();
    fireEvent.click(getByText(/Quer conversar sobre o seu caso\?/).closest("a"));
    expect(window.dataLayer).toEqual([]);

    localStorage.setItem("cookieConsent", "all");
    fireEvent.click(getByText(/Quer conversar sobre o seu caso\?/).closest("a"));
    fireEvent.click(container.querySelector('a[href^="mailto:"]'));
    fireEvent.click(getByLabelText("whatsapp"));
    fireEvent.click(getByLabelText("Github"));
    expect(window.dataLayer).toEqual([
      { event: "whatsapp_click", link_location: "home_lista", page_type: "home", ref: "site-home" },
      { event: "contact", method: "whatsapp", link_location: "home_lista", page_type: "home", ref: "site-home" },
      { event: "contact", method: "email", link_location: "home_lista", page_type: "home", ref: "site-home" },
      { event: "whatsapp_click", link_location: "sociais", page_type: "home", ref: "site-sociais" },
      { event: "contact", method: "whatsapp", link_location: "sociais", page_type: "home", ref: "site-sociais" },
    ]);
  });
});
