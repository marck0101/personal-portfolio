import { FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa'
import conteudo from './conteudo.json'
import { resolverLink, chaveDoLink } from './contato'
import ArquiteturaImg from '../img/escritorio-arquitetura.webp'
import DashImg from '../img/sistema-dash-gh.webp'
import BlogImg from '../img/blog-marcos.webp'
import VetImg from '../img/veterinaria-tamires.webp'
import NoiteADoisImg from '../img/noite-a-dois.webp'
import NextMoviesImg from '../img/next-movies.webp'
import JbImobiliariaImg from '../img/jb-imobiliaria.webp'
import CatalogoImg from '../img/catalogo-servicos.webp'
import LandingImg from '../img/landing-page.webp'

// Os TEXTOS ficam em conteudo.json (fonte única, também lida pelo pós-build
// que gera o HTML de cada rota, o sitemap.xml e o llms.txt). Aqui só entram o
// que o JSON não guarda: ícones (JSX) e imagens (importadas pelo webpack).

const IMAGENS = {
  'escritorio-arquitetura': ArquiteturaImg,
  'jb-imobiliaria': JbImobiliariaImg,
  'noite-a-dois': NoiteADoisImg,
  'sistema-dash-gh': DashImg,
  'blog-marcos': BlogImg,
  'veterinaria-tamires': VetImg,
  'next-movies': NextMoviesImg,
  'catalogo-servicos': CatalogoImg,
  'landing-page': LandingImg,
}

const ICONES = {
  whatsapp: <FaWhatsapp />,
  Github: <FaGithub />,
  LinkedIn: <FaLinkedin />,
}

export const info = {
  ...conteudo,
  // O link do WhatsApp usa o marcador {whatsapp}, trocado pelo número único do JSON
  // Link "{wa:chave}" no JSON vira o WhatsApp com a mensagem e o ref daquele item
  // (conteudo.json "contato", src/info/contato.js); "contato" guarda a chave para o evento
  socials: conteudo.socials.map((s) => ({
    ...s,
    link: resolverLink(s.link),
    contato: chaveDoLink(s.link),
    icon: ICONES[s.label],
  })),
  miniBio: conteudo.miniBio.map((m) => ({
    ...m,
    link: resolverLink(m.link),
    contato: chaveDoLink(m.link),
  })),
  // Projeto com "oculto": true no JSON não aparece em lugar nenhum
  portfolio: conteudo.portfolio
    .filter((p) => !p.oculto)
    .map((p) => ({ ...p, image: IMAGENS[p.imagem] || null })),
}
