import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import CookieBanner, { abrirPreferenciasCookies } from "./CookieBanner";

// document.cookie simulado: o jsdom não aceita cookie de .marck0101.com.br em localhost
let jar;
let sets;
const hoje = () => new Date().toISOString().slice(0, 10);
beforeEach(() => {
  jar = new Map();
  sets = [];
  Object.defineProperty(document, "cookie", {
    configurable: true,
    get: () => [...jar].map(([k, v]) => `${k}=${v}`).join("; "),
    set: (raw) => {
      sets.push(raw);
      const par = raw.split(";")[0];
      const i = par.indexOf("=");
      jar.set(par.slice(0, i).trim(), par.slice(i + 1).trim());
    },
  });
  localStorage.clear();
  window.enableAnalytics = jest.fn();
  window.disableAnalytics = jest.fn();
});
afterEach(() => {
  delete process.env.REACT_APP_CONSENT_SHARED;
  delete document.cookie;
});

describe("CookieBanner desligado (padrão): igual a hoje", () => {
  test("Aceitar todos grava cookieConsent e nenhum cookie novo", () => {
    render(<CookieBanner />);
    expect(screen.getByRole("button", { name: "Só essenciais" }).className).toBe("btn-secundario");
    expect(screen.getByRole("button", { name: "Aceitar todos" }).className).toBe("btn-primario");
    fireEvent.click(screen.getByRole("button", { name: "Aceitar todos" }));
    expect(localStorage.getItem("cookieConsent")).toBe("all");
    expect(sets).toEqual([]);
    expect(window.enableAnalytics).toHaveBeenCalled();
  });
});

describe("CookieBanner com aceite único", () => {
  beforeEach(() => {
    process.env.REACT_APP_CONSENT_SHARED = "1";
  });

  test("sem cookie: texto comum e Recusar com o mesmo destaque de Aceitar", () => {
    render(<CookieBanner />);
    expect(screen.getByText(/A escolha vale para os quatro endereços/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Recusar" }).className).toBe(screen.getByRole("button", { name: "Aceitar" }).className);
  });

  test("Aceitar grava m0101_consent (a chave antiga não) e liga a medição", () => {
    render(<CookieBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Aceitar" }));
    expect(jar.get("m0101_consent")).toBe(`v1|${hoje()}|a1d0`);
    expect(localStorage.getItem("cookieConsent")).toBeNull();
    expect(window.enableAnalytics).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("cookie de outro site esconde o banner; Preferências reabre e Recusar revoga", () => {
    jar.set("m0101_consent", `v1|${hoje()}|a1d0`);
    render(<CookieBanner />);
    expect(screen.queryByRole("dialog")).toBeNull();
    act(() => abrirPreferenciasCookies());
    fireEvent.click(screen.getByRole("button", { name: "Recusar" }));
    expect(jar.get("m0101_consent")).toBe(`v1|${hoje()}|a0d0`);
    expect(window.disableAnalytics).toHaveBeenCalled();
  });

  test("a chave antiga sozinha não esconde o banner", () => {
    localStorage.setItem("cookieConsent", "all");
    render(<CookieBanner />);
    expect(screen.getByRole("dialog", { name: "Aviso de cookies" })).toBeTruthy();
  });
});
