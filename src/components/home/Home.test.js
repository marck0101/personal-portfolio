import React from "react";
import { render } from "@testing-library/react";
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
