import { itemContato } from "../info/contato";

// Eventos de contato no dataLayer, lidos pelo GTM-KSZJXTHM (tags GA4 "whatsapp_click"
// e "contact" por evento personalizado). Mesmos nomes e parâmetros da LP e do blog:
// link_location, page_type, ref; "contact" leva também o método (whatsapp, email, linkedin).
// Só sai evento com "Aceitar todos" (localStorage.cookieConsent === "all"), a mesma regra
// que libera o GTM no public/index.html.

export function medicaoPermitida() {
  try {
    return localStorage.getItem("cookieConsent") === "all";
  } catch {
    return false;
  }
}

export function enviarEvento(evento) {
  if (!medicaoPermitida()) return false;
  (window.dataLayer = window.dataLayer || []).push(evento);
  return true;
}

// Clique num link de contato. chave = item de conteudo.json "contato.itens" (dá ref,
// page_type e link_location). method: "whatsapp" | "email" | "linkedin".
export function registrarContato(method, chave) {
  const { ref, page_type, link_location } = itemContato(chave);
  if (method === "whatsapp") {
    enviarEvento({ event: "whatsapp_click", link_location, page_type, ref });
  }
  enviarEvento({ event: "contact", method, link_location, page_type, ref });
}
