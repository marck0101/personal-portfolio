# Changelog

## 28/11/2026 · P-18 · integração dos sites (portfólio, blog e catálogo)

- `/portfolio`: dois cartões novos, **Catálogo de serviços** (servicos.marck0101.com.br) e **Landing page** (lp.marck0101.com.br). Sem imagem por enquanto (placeholder "imagem em breve").
- Cartão do **Blog** ampliado com os bastidores (painel admin, SEO/GEO, front e back separados), só texto.
- Âncoras estáveis em todos os cartões: `#catalogo-servicos`, `#landing-page`, `#blog`, `#dashboard`, `#veterinaria-tamires`, `#jb-imobiliaria`, `#tais`, `#noite-a-dois`, `#next-movies`. A rolagem até o hash funciona na SPA (`rolarParaHash`) e há `scroll-margin-top` no cartão.
- "Como foi feito" nos cartões Blog (3 posts) e Dashboard (1 post), só posts publicados.
- `/gestor-de-trafego` e `/programador`: bloco "No catálogo de serviços" com links para os serviços que combinam (também no `<noscript>` do pós-build).
- JSON-LD (`public/index.html`): `Person` com `sameAs` cruzado (portfólio, blog, catálogo) e `ProfessionalService` com `@id` `https://servicos.marck0101.com.br/#negocio` e `founder` apontando para o `#person`.
- Teste novo: `src/components/portfolio/Portfolio.test.js` (ids, rolagem, links sem UTM, só posts publicados).
- Pendente: capas dos dois cartões novos e prints do painel do blog (WebP com alt, localhost com dados de seed).
