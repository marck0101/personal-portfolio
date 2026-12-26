# Operação — personal-portfolio

Push na `main` publica `marck0101.com.br` em 1 a 2 minutos (CLAUDE.md, seção 10). Antes do push,
`npm test` e `npm run build` verdes.

## Merges pendentes (07/12/2026)

Índice de todos os repositórios: `C:\dev\saidas\MERGES-PENDENTES-2026-12-07.md`.

**Ordem dos PRs:** #6 → #10 → este runbook. Não há conflito entre eles (conferido em 06/12).

1. Mescle o #6 (só `docs/marca/BRAND.md`).
2. Mescle o #10 (a home linka os temas do blog e o sitemap sai sem `priority`). O push publica.
3. Confira a home e `https://marck0101.com.br/sitemap.xml`.

**Variáveis que faltam:** nenhuma.

**Pendente, não bloqueia:** trocar o `marck0101.com.br` pelo catálogo exige o mapa de URLs antigas
para os 301 (Etapa 7 do catalog0101).

**Como desfazer:** `git revert -m 1 <commit do merge>` e push.
