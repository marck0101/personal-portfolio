import conteudo from "./conteudo.json";

// Links de WhatsApp com referência por página. Mesmo formato da LP
// (LP-marketing, content/whatsapp.json): "<prefixo> (ref: <ref>). <pedido>".
// Textos, refs, page_type e link_location ficam em conteudo.json (chave "contato").

export function itemContato(chave) {
  const item = conteudo.contato.itens[chave];
  if (!item) throw new Error(`Item de contato desconhecido: ${chave}`);
  return item;
}

export function mensagemWhatsApp(chave) {
  const item = itemContato(chave);
  return `${conteudo.contato.prefixo} (ref: ${item.ref}). ${item.pedido}`;
}

export function linkWhatsApp(chave) {
  return `https://wa.me/${conteudo.whatsapp}?text=${encodeURIComponent(mensagemWhatsApp(chave))}`;
}

// "{wa:chave}" no JSON vira o link de WhatsApp daquele item; o resto passa igual.
export function resolverLink(link) {
  const m = /^\{wa:([\w-]+)\}$/.exec(link || "");
  return m ? linkWhatsApp(m[1]) : link;
}

export function chaveDoLink(link) {
  const m = /^\{wa:([\w-]+)\}$/.exec(link || "");
  return m ? m[1] : null;
}

export function linkEmail() {
  return `mailto:${conteudo.email}?subject=${encodeURIComponent(conteudo.contato.assuntoEmail)}`;
}
