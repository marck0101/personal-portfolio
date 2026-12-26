import { linkWhatsApp, mensagemWhatsApp, resolverLink } from "../info/contato";
import conteudo from "../info/conteudo.json";
import { enviarEvento, medicaoPermitida, registrarContato } from "./medicao";

beforeEach(() => {
  localStorage.clear();
  window.dataLayer = [];
});

test("mensagem no formato da LP: prefixo (ref: ...). pedido", () => {
  expect(mensagemWhatsApp("home")).toBe(
    "Olá! Vim pelo site marck0101.com.br (ref: site-home). Quero o pré-diagnóstico gratuito da minha presença no Google, dos anúncios e do site."
  );
  expect(linkWhatsApp("home")).toBe(`https://wa.me/5555996337049?text=${encodeURIComponent(mensagemWhatsApp("home"))}`);
});

test("todo item de contato tem ref único com prefixo site-, page_type e link_location", () => {
  const itens = Object.values(conteudo.contato.itens);
  const refs = itens.map((i) => i.ref);
  expect(new Set(refs).size).toBe(refs.length);
  itens.forEach((i) => {
    expect(i.ref).toMatch(/^site-[a-z-]+$/);
    expect(i.page_type).toMatch(/^[a-z_]+$/);
    expect(i.link_location).toMatch(/^[a-z_]+$/);
    expect(i.pedido.length).toBeGreaterThan(10);
  });
});

test("cada página de serviço aponta para itens que existem", () => {
  Object.values(conteudo.services).forEach((s) => {
    expect(conteudo.contato.itens[s.contato.topo]).toBeDefined();
    expect(conteudo.contato.itens[s.contato.fim]).toBeDefined();
  });
});

test("resolverLink troca {wa:chave} e deixa os outros links iguais", () => {
  expect(resolverLink("{wa:sociais}")).toBe(linkWhatsApp("sociais"));
  expect(resolverLink("/programador")).toBe("/programador");
});

test("medição só com cookieConsent === 'all'", () => {
  expect(medicaoPermitida()).toBe(false);
  expect(enviarEvento({ event: "x" })).toBe(false);
  localStorage.setItem("cookieConsent", "essential");
  expect(medicaoPermitida()).toBe(false);
  localStorage.setItem("cookieConsent", "all");
  expect(medicaoPermitida()).toBe(true);
  registrarContato("linkedin", "sociais");
  expect(window.dataLayer).toEqual([
    { event: "contact", method: "linkedin", link_location: "sociais", page_type: "home", ref: "site-sociais" },
  ]);
});
