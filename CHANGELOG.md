# Changelog

## 26/12/2026 · sem o caso de turismo (ROAS de ~35x e CPA de R$ 3,70)

- Decisão D3 do Marcos (26/12): o número sai até confirmar de qual conta veio e se pode ser divulgado, como já foi feito na LP (#12), no catálogo (#36) e no post "De dev a gestor" (blog-backend #113).
- `/gestor-de-trafego`, bloco "Resultados": sai o item "Turismo e agenciamento". Ficam os outros quatro. "Turismo" continua na lista de segmentos atendidos, sem número.
- Teste: `src/info/resultados.test.js` barra "35x" e "3,70" no `conteudo.json`.

## 25/12/2026 · contato no topo e medido (T3)

- `/gestor-de-trafego` e `/programador`: botão "Pedir o pré-diagnóstico gratuito" (WhatsApp com mensagem pronta) no cabeçalho, visível sem rolar em 390 e 1280 px. É o único `.btn-primario` do cabeçalho; o do bloco final ("Quer conversar sobre o seu caso?") continua, cada um no seu bloco.
- Home: o item 04 ("Quer conversar sobre o seu caso?") vai para o WhatsApp do pré-diagnóstico; o e-mail fica logo abaixo da lista, como alternativa ("Prefere e-mail?").
- Mensagens de WhatsApp com referência por página, no formato da LP: `Olá! Vim pelo site marck0101.com.br (ref: site-…). <pedido>`. Fonte única em `conteudo.json` (`contato`); links `{wa:chave}` no JSON; montagem em `src/info/contato.js`. Refs: `site-home`, `site-sociais`, `site-trafego-topo`, `site-trafego-fim`, `site-programador-topo`, `site-programador-fim`.
- Eventos no dataLayer (`src/utils/medicao.js`), só com `cookieConsent === "all"`: `whatsapp_click` {link_location, page_type, ref} e `contact` {method: whatsapp | email | linkedin, link_location, page_type, ref}. O GTM-KSZJXTHM já tem as tags GA4 desses dois eventos (evento personalizado) e nenhum gatilho de clique que envie os mesmos eventos ao GA4, então não há contagem dobrada.
- Testes: `ServicePage.test.js`, `utils/medicao.test.js` e casos novos em `Home.test.js` (href com número e ref, eventos com e sem consentimento). Conferência de viewport manual com Playwright.
- "ROAS de ~35x" e "CPA de R$ 3,70" não foram mexidos (decisão D3 do Marcos).

## 25/12/2026 · T6 · aceite único dos quatro sites, desligado por variável

- Pedido T6 da fila de conversão, empilhado sobre o PR #21 (T7). Fica **desligado** até a decisão D2 do Marcos: só liga com `REACT_APP_CONSENT_SHARED=1` no build da Netlify, junto com os outros três sites.
- Cookie `m0101_consent` em `.marck0101.com.br` (`Path=/`, 180 dias, `SameSite=Lax`, `Secure`), valor `v1|AAAA-MM-DD|a1d0` (versão, data da escolha, análise sim/não, anúncios reservado e sempre `d0`). A escolha feita em qualquer um dos quatro sites vale para os outros; revogar num vale para todos.
- Ligado: sem cookie = "não" e banner aberto; Recusar com o mesmo destaque de Aceitar; texto do banner e da política igual nos quatro; só análise (`ad_storage`, `ad_user_data` e `ad_personalization` negados); a chave antiga não vira aceite; `?notrack=1` continua vencendo.
- Desligado (padrão), tudo igual a antes. Formato, como ligar e o que muda: `CLAUDE.md`, "Aceite único dos quatro sites".
- No site principal, com a variável ligada: o aceite deixa de liberar anúncios (hoje "Aceitar todos" libera `ad_*`), o banner vira "Recusar"/"Aceitar" com o mesmo estilo (hoje "Aceitar todos" tem mais destaque), o rodapé ganha "Preferências de cookies" (não existia), revogar para GTM e Clarity na hora (`window.disableAnalytics`) e a política ganha a seção 7.
- **Testes:** `src/utils/consentimentoUnico.test.js` (formato e bloco ES5 do `index.html`), `src/info/aceiteUnicoIndexHtml.test.js` e `src/components/cookies/CookieBanner.test.js`. Build conferido: sem a variável o `index.html` sai com `__aceiteUnico=!1` e o texto novo não entra no bundle.

## 25/12/2026 · T7 · navegador do autor

- `?notrack=1` em qualquer página marca o navegador (localStorage `analytics-optout`, a mesma chave do blog): GTM, GA4, Pixel e Clarity não carregam nem com "Aceitar todos", e o `dataLayer` passa a ser uma lista que não guarda nada (nenhum evento do site, como `skin_toggle` ou os de contato, fica registrado). Vale para todas as páginas até abrir uma com `?notrack=0`. Código em `public/index.html`, antes do Consent Mode.
- Domínio: nada mudou. A medição já era restrita por lista exata (`marck0101.com.br` e `www.marck0101.com.br`); a prévia da Netlify não mede. Agora isso tem teste.
- A regra de consentimento não mudou.
- Teste novo: `src/info/medicaoIndexHtml.test.js` roda os scripts do `public/index.html` com domínio e query string controlados.

## 22/12/2026 · print antigo da cliente removido

- Sai `src/img/taismuller-arquiteta.png` (pedido do Marcos). O site não usava o arquivo, mas o nome dele identificava a cliente. O print em uso é `escritorio-arquitetura.webp`.

## 22/12/2026 · acabamento do Caderno de testes (PR #18)

- Prints sem corte: cada cartão tem o campo `proporcao` ([largura, altura]) e o `<img>` recebe `width`/`height` na mesma proporção, sem salto de layout. Catálogo e landing 16/10; arquitetura 1350/577; dashboard 1350/589; blog 1029/606; Noite a Dois e Next Movies 16/9.
- Cartão de arquitetura: título "Site de escritório de arquitetura", sem nome, link ou cidade da cliente. Volta o print, cortando os 68 px do topo, onde aparecia o nome; o arquivo passa a se chamar `escritorio-arquitetura.webp`. No lugar do link: "Projeto no ar. Nome e link só com autorização da cliente."
- Campo novo `noAr`: conta no "N de 7" e na situação do índice, separado do link (`live`). O cartão de arquitetura conta como no ar sem ter link.
- Fita: variável `--fita` em `base.scss` (#C9D2BF no claro, #7A8B6F no escuro, opacidade 0.88). Jornal e Terminal seguem com `--dado-grafico` (opacidade 0.4). Posição por cartão no campo `fita` ({ "left" } ou { "right" }).
- Índice "Na mesa agora": campo `curto`, um nome por linha (sem quebra a partir de 360 px).
- Textos mais curtos no catálogo, na landing e no blog; destaques que repetiam o bilhete saíram; "Como foi feito" do blog fica com 2 posts. A página caiu de 7.798 para 7.132 px em 390.
- Links conferidos em 22/12/2026: 8 de 8 com 200. Resultado: 6 de 7 no ar.

## 19/12/2026 · cartão de arquitetura sem identificar a cliente (variante)

- Nome, link e print da cliente saem de `/portfolio`, de `/programador`, do JSON-LD e do llms.txt.
- A âncora do cartão passa a ser `#site-arquitetura` (o catálogo não usa a antiga).
- Campos opcionais do cartão: `semLink` e `semImagem`, com o texto que aparece no lugar.

## 19/12/2026 · celular (P-20261219-23)

- Home: fim da rolagem horizontal (184 px em 360, 154 px em 390). A assinatura em negrito tinha `white-space: nowrap` e alargava a página.
- Cabeçalho no celular: botões de tema ao lado do logo e links em uma linha só (de 150 para 101 px de altura).
- Foto da home menor no celular, para o nome aparecer na primeira tela.
- Áreas de toque de 44 px no menu, no rodapé, nos temas do blog, nas redes e no aviso de cookies.
- Contraste no tema claro: link e botão em tijolo-escuro (`--link`) e texto pequeno em tinta-suave (regra de 01/12/2026). Os tokens de `marck0101-temas.css` não mudaram.
- `/portfolio`: duas colunas a partir de 768 px e título sem salto quando a fonte carrega (CLS 0,14 → 0,004).
- Aviso de cookies: o nome lido pelo leitor de tela é o texto do botão (sem `aria-label` diferente).

## 17/12/2026 · portfólio no estilo Caderno de testes (proposta)

- `/portfolio` vira um "caderno de testes": cada print aparece colado com fita e levemente girado, com um bilhete e uma seta, e o texto ao lado, sempre reto. Os cartões alternam de lado. Os projetos pessoais ficam em dupla, com o print em cima.
- Abertura nova: título, dado principal "N de M projetos no ar" (conta os cartões com `live`), data da conferência (`paginas.portfolio.conferido`), botão "Arrumar a mesa" (zera o giro, com `aria-pressed`) e o índice "Na mesa agora", com âncoras para cada cartão, na mesma ordem.
- `conteudo.json`: campos novos `nota` (bilhete, até 90 caracteres, só fato documentado) e `giro` (graus, até 1,6) em cada projeto. O pós-build não usa os dois.
- Sem "fig. 0N" nos cartões: numeração 01 a 07 em mono (BRAND.md §5).
- Só tokens: fita em `--dado-grafico`, seta e dado em `--destaque`, bilhete em `--fonte-titulo` itálica. Funciona nos temas Relatório, Relatório escuro, Jornal e Terminal.
- `sistema-dash-gh.webp`: print novo com os números cobertos e sem o cabeçalho (antes mostrava o nome da empresa e valores de mídia). `blog-marcos.webp`: print do blog atual.
- Testes novos em `Portfolio.test.js` (bilhete e giro, sem "fig.", ordem do índice, dado principal, botão). Imagens dos cartões passam a declarar 559×349.
- Home: a legenda da foto perde o "fig. 01" pelo mesmo motivo e fica só "Marcos Henrique Corrêa, Santa Rosa/RS".
- Visual de referência: Figma "marck0101 — Brand Identity", pág. 03, quadro "Portfólio · Caderno de testes (proposta 17/12/2026)".

## 15/12/2026 · gestor de tráfego primeiro

- Subtítulo da home (`position`) vira "Gestor de tráfego e programador full stack" (antes "Programador full stack e gestor de tráfego"); reflete também no `<noscript>`, no `llms.txt` e na capa `og-cover.html`.
- JSON-LD de `public/index.html`: `jobTitle` "Gestor de Tráfego e Desenvolvedor Full Stack", ocupação "Desenvolvedor Full Stack" e nome da ProfilePage "Marcos Henrique Corrêa | Gestor de Tráfego e Tracking" (igual ao title da home). `@id` da Pessoa e foto não mudaram.
- `/about`: title "Sobre Marcos Henrique Corrêa | Tráfego Pago e Programador" e description com "gestor de tráfego e programador full stack".

## 14/12/2026 · P-20261214-39 · aprovações da sprint sem freelancer

- Home: title/meta/OG passam a "Gestor de Tráfego e Tracking" (title com 53 caracteres, dentro do limite de 60 do `seo.test.js`; "com base em desenvolvimento" fica na description e nas metas). Hero: "Cada decisão de mídia parte de dado medido." e assinatura "Mídia paga, SEO e tracking bem feitos, com medição em cada etapa."; Sobre: "Conduzo tráfego pago, SEO e tracking...".
- `/portfolio`: JB Imobiliária e Veterinária Tamires saem do site, do JSON-LD e do llms.txt (`oculto: true`, reversível; o item "fora do ar" de `/programador` foi removido). Noite a Dois e Next Movies vão para a seção "Projetos pessoais", abaixo dos trabalhos (campo `pessoal`).
- Menu: Gestor de tráfego, Serviços, Blog, Sobre. Programador e Portfólio ficam como páginas secundárias (rodapé e áreas de atuação).
- `/about` abre com "Sou gestor de tráfego em Santa Rosa/RS e atendo negócios locais em todo o Brasil...".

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
