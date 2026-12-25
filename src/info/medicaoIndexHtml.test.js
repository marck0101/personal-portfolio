// Roda os scripts de medição do public/index.html (o mesmo texto que vai ao ar) num
// window de teste, com hostname e query string controlados. Cobre: navegador do autor
// (?notrack=1 / ?notrack=0) e medição só no domínio de produção (lista exata).
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../../public/index.html"), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const headScript = scripts.find((s) => s.includes("gtag('consent', 'default'"));
const bodyScript = scripts.find((s) => s.includes("PROD_HOSTS"));

// Monta um "window" com location falsa e executa os dois scripts na ordem da página.
function abrir(url, { consent = "all" } = {}) {
  const u = new URL(url);
  const listeners = {};
  const inseridos = [];
  const store = abrir.store;
  if (consent) store.cookieConsent = consent;
  const localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
  };
  const elemento = () => ({ set src(v) { inseridos.push(v); } });
  const document = {
    visibilityState: "visible",
    createElement: elemento,
    getElementsByTagName: () => [{ parentNode: { insertBefore: (el) => el } }],
  };
  const win = {
    addEventListener: (evt, fn) => {
      (listeners[evt] = listeners[evt] || []).push(fn);
    },
  };
  const location = { hostname: u.hostname, search: u.search };
  const run = (codigo) =>
    // eslint-disable-next-line no-new-func
    new Function("window", "location", "localStorage", "document", "setTimeout", `var dataLayer; ${codigo.replace(/dataLayer\.push/g, "window.dataLayer.push")}`)(
      win,
      location,
      localStorage,
      document,
      () => 0
    );
  run(headScript);
  run(bodyScript);
  const interagir = () => (listeners.click || []).forEach((fn) => fn());
  return { win, inseridos, interagir, store };
}

beforeEach(() => {
  abrir.store = {};
});

const carregouGtm = (r) => r.inseridos.some((s) => s.includes("googletagmanager.com/gtm.js?id=GTM-KSZJXTHM"));

describe("public/index.html: onde e para quem mede", () => {
  test("no domínio de produção, com aceite, carrega o GTM na primeira interação", () => {
    for (const host of ["marck0101.com.br", "www.marck0101.com.br"]) {
      abrir.store = {};
      const r = abrir(`https://${host}/`);
      r.interagir();
      expect(carregouGtm(r)).toBe(true);
    }
  });

  test.each(["personal-portfolio.netlify.app", "deploy-preview-20--marck0101.netlify.app", "localhost", "marck0101.com.br.evil.com"])(
    "fora da lista exata (%s) não carrega nada, nem com aceite",
    (host) => {
      const r = abrir(`https://${host}/`);
      r.interagir();
      r.win.enableAnalytics();
      expect(r.inseridos).toEqual([]);
    }
  );

  test("?notrack=1 marca o navegador: sem GTM/Clarity e sem eventos, também nas páginas seguintes", () => {
    let r = abrir("https://marck0101.com.br/?notrack=1");
    r.interagir();
    r.win.enableAnalytics();
    expect(r.inseridos).toEqual([]);
    expect(r.store["analytics-optout"]).toBe("1");
    r.win.dataLayer.push({ event: "whatsapp_click" });
    expect(r.win.dataLayer).toHaveLength(0);

    r = abrir("https://marck0101.com.br/portfolio");
    r.interagir();
    expect(r.inseridos).toEqual([]);
    expect(r.win.__autorSemMedicao).toBe(true);
    r.win.dataLayer.push({ event: "skin_toggle" });
    expect(r.win.dataLayer).toHaveLength(0);
  });

  test("?notrack=0 desfaz e a medição volta", () => {
    abrir("https://marck0101.com.br/?notrack=1");
    const r = abrir("https://marck0101.com.br/?notrack=0");
    expect(r.store["analytics-optout"]).toBeUndefined();
    r.interagir();
    expect(carregouGtm(r)).toBe(true);
    // dataLayer normal: o consent default e os eventos ficam registrados
    expect(r.win.dataLayer.length).toBeGreaterThan(0);
  });

  test("sem aceite nada carrega (regra de consentimento inalterada)", () => {
    const r = abrir("https://marck0101.com.br/", { consent: "essential" });
    r.interagir();
    expect(r.inseridos).toEqual([]);
  });
});
