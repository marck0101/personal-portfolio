// Aceite único no public/index.html: com REACT_APP_CONSENT_SHARED=1 (o CRA troca o marcador no build)
// o cookie m0101_consent decide; sem a variável, tudo como antes (cookieConsent no localStorage).
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../../public/index.html"), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const headScript = scripts.find((s) => s.includes("gtag('consent', 'default'"));
const bodyScript = scripts.find((s) => s.includes("PROD_HOSTS"));
const hoje = () => new Date().toISOString().slice(0, 10);

function abrir(url, { unico = false, cookie = "", legacy } = {}) {
  const u = new URL(url);
  const listeners = {};
  const inseridos = [];
  const store = {};
  if (legacy) store.cookieConsent = legacy;
  const localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
  };
  const document = {
    visibilityState: "visible",
    cookie,
    createElement: () => ({ set src(v) { inseridos.push(v); } }),
    getElementsByTagName: () => [{ parentNode: { insertBefore: (el) => el } }],
  };
  const win = {
    addEventListener: (evt, fn) => {
      (listeners[evt] = listeners[evt] || []).push(fn);
    },
  };
  const location = { hostname: u.hostname, search: u.search, protocol: u.protocol };
  // O que o CRA faz no build: troca %REACT_APP_CONSENT_SHARED% pelo valor (ou deixa o marcador, sem a variável)
  const build = (codigo) => (unico ? codigo.split("%REACT_APP_CONSENT_SHARED%").join("1") : codigo);
  const run = (codigo) =>
    // eslint-disable-next-line no-new-func
    new Function("window", "location", "localStorage", "document", "setTimeout", `var dataLayer; ${build(codigo).replace(/dataLayer\.push/g, "window.dataLayer.push")}`)(
      win,
      location,
      localStorage,
      document,
      () => 0
    );
  // No navegador o gtag() do <head> é global; aqui cada script roda numa função, então ele é repassado
  run(`${headScript}\n;window.gtag = gtag`);
  run(`var gtag = window.gtag;\n${bodyScript}`);
  const interagir = () => (listeners.click || []).forEach((fn) => fn());
  const consent = () => (win.dataLayer || []).map((a) => Array.from(a)).filter((a) => a[0] === "consent");
  return { win, inseridos, interagir, consent };
}

const carregouGtm = (r) => r.inseridos.some((s) => s.includes("gtm.js?id=GTM-KSZJXTHM"));
const PROD = "https://marck0101.com.br/";

describe("aceite único DESLIGADO (sem a variável): igual a hoje", () => {
  test("o marcador sem valor vale false", () => {
    expect(abrir(PROD).win.__aceiteUnico).toBe(false);
  });
  test("a chave antiga 'all' mede e libera anúncios como antes", () => {
    const r = abrir(PROD, { legacy: "all" });
    r.interagir();
    expect(carregouGtm(r)).toBe(true);
    expect(r.consent()[1]).toEqual(["consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" }]);
  });
  test("cookie novo sem a chave antiga não mede", () => {
    const r = abrir(PROD, { cookie: `m0101_consent=v1|${hoje()}|a1d0` });
    r.interagir();
    expect(carregouGtm(r)).toBe(false);
  });
  test("disableAnalytics não faz nada", () => {
    const r = abrir(PROD, { legacy: "all" });
    r.interagir();
    r.win.disableAnalytics();
    expect(r.consent()).toHaveLength(2);
  });
});

describe("aceite único LIGADO", () => {
  test("sem cookie: nada carrega", () => {
    const r = abrir(PROD, { unico: true });
    expect(r.win.__aceiteUnico).toBe(true);
    r.interagir();
    expect(r.inseridos).toEqual([]);
  });
  test("cookie com análise=sim vindo de outro site: mede só análise (anúncios negados)", () => {
    const r = abrir(PROD, { unico: true, cookie: `_ga=GA1.1.1.2; m0101_consent=v1|${hoje()}|a1d0` });
    r.interagir();
    expect(carregouGtm(r)).toBe(true);
    expect(r.consent()[1]).toEqual(["consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" }]);
  });
  test("cookie com análise=não: nada carrega", () => {
    const r = abrir(PROD, { unico: true, cookie: `m0101_consent=v1|${hoje()}|a0d0` });
    r.interagir();
    expect(r.inseridos).toEqual([]);
  });
  test("a chave antiga sozinha não vira aceite", () => {
    const r = abrir(PROD, { unico: true, legacy: "all" });
    r.interagir();
    expect(r.inseridos).toEqual([]);
  });
  test("?notrack=1 vence o aceite", () => {
    const r = abrir(`${PROD}?notrack=1`, { unico: true, cookie: `m0101_consent=v1|${hoje()}|a1d0` });
    r.interagir();
    r.win.enableAnalytics();
    expect(r.inseridos).toEqual([]);
  });
  test("revogar nega tudo na hora", () => {
    const r = abrir(PROD, { unico: true, cookie: `m0101_consent=v1|${hoje()}|a1d0` });
    r.interagir();
    r.win.disableAnalytics();
    expect(r.consent().at(-1)).toEqual(["consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" }]);
  });
});
