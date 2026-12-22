# Site em Next.js: plano

Desenho: `docs/superpowers/specs/2026-12-22-site-nextjs-design.md`. Projeto em `web/`. O site da raiz não é alterado.

1. **Base.** `next`, `react`, `d3-geo`, TypeScript. Textos extraídos de `js/site.js` para `src/i18n/{pt,en,de}.json`. Rotas em `src/app/[lang]`, com português na raiz por `rewrites`. Verificação: `npm run build` gera 18 páginas (6 por idioma).
2. **Empresa.** Capa, abertura azul com fotografia sobreposta e sem botões, Sobre nós, antes e depois, serviços, obras em grelha fixa.
3. **Alemanha, Recrutamento, Orçamento, legais.** Mapa, um vídeo, formulários com a mesma validação do site atual.
4. **Movimento.** `Curtain` (mudança de página) e `Reveal` (fotografias e títulos). Nada disto corre com `prefers-reduced-motion`.
5. **Verificação.** O TypeScript falha a compilação se faltar uma chave num idioma. `npm test` cobre os dados dos formulários. Navegador em 1440, 900 e 375 px, nos três idiomas, com teclado e sem JavaScript.
