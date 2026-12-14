# Changelog

## 05/12/2026 · auditoria SEO/GEO (itens 3 e 4)

- Sitemap sem `<priority>` (o Google ignora): `scripts/pos-build.js` gera só `loc` e `lastmod`.
- Home com a seção "No blog, por tema", linkando os 5 temas do blog (`https://blog.marck0101.com.br/temas/<slug>`, sem UTM): trafego-pago-medido, dashboards-e-bi, site-rapido-e-encontravel, seguranca-na-diretoria, engenharia-no-marketing. Lista em `conteudo.json` (`temasBlog`), também no `<noscript>` da home e no `llms.txt`.
- Testes novos: `src/components/home/Home.test.js` e `src/info/sitemap.test.js`.

## 29/11/2026 · correção do número de WhatsApp

- Número correto: 5555996337049, exibido como (55) 99633-7049 (antes estava 5555963370494, errado).
- `conteudo.json` (`whatsapp`) é a fonte única: o link social do WhatsApp usa o marcador `{whatsapp}`, trocado em `src/info/Info.js`. O JSON-LD estático de `public/index.html` foi corrigido para +55 55 99633-7049.
- Teste de guarda: `src/info/whatsapp.test.js` (número, link, ausência do número antigo em src/ e public/, JSON-LD igual ao JSON).

## 28/11/2026 · P-18 · integração dos sites (portfólio, blog e catálogo)

- `/portfolio`: dois cartões novos, **Catálogo de serviços** (servicos.marck0101.com.br) e **Landing page** (lp.marck0101.com.br). Com capa em WebP (1280x800, print do site no ar, sem banner de cookies) e alt próprio (campo `alt` no JSON).
- Cartão do **Blog** ampliado com os bastidores (painel admin, SEO/GEO, front e back separados), só texto.
- Âncoras estáveis em todos os cartões: `#catalogo-servicos`, `#landing-page`, `#blog`, `#dashboard`, `#veterinaria-tamires`, `#jb-imobiliaria`, `#tais`, `#noite-a-dois`, `#next-movies`. A rolagem até o hash funciona na SPA (`rolarParaHash`) e há `scroll-margin-top` no cartão.
- "Como foi feito" nos cartões Blog (3 posts) e Dashboard (1 post), só posts publicados.
- `/gestor-de-trafego` e `/programador`: bloco "No catálogo de serviços" com links para os serviços que combinam (também no `<noscript>` do pós-build).
- JSON-LD (`public/index.html`): `Person` com `sameAs` cruzado (portfólio, blog, catálogo) e `ProfessionalService` com `@id` `https://servicos.marck0101.com.br/#negocio` e `founder` apontando para o `#person`.
- Teste novo: `src/components/portfolio/Portfolio.test.js` (ids, rolagem, links sem UTM, só posts publicados).
- Pendente: prints do painel do blog (WebP com alt, localhost com dados de seed).
