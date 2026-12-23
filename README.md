# MR Construções - Website Institucional

Website institucional da **MR Construções** (*Marco Paulo Ribeiro Unipessoal, Lda.*), empresa de construção e reabilitação de habitações em Portugal com equipas especializadas em carpintaria de cofragem e estruturas em betão armado na Alemanha.

Projeto estático de elevada performance, multilingue (**PT / EN / DE**), sem cookies de rastreio e com tipografia alojada localmente em conformidade com o RGPD.

O site está em `web/`. Cada push para `main` publica-o em dois sítios:

- **Vercel** (principal): https://mr-construcoes-site.vercel.app
- **GitHub Pages** (cópia estática): https://midi-8.github.io/mr-construcoes/

---

## Desenvolvimento

Next.js (App Router), React e TypeScript, sem biblioteca de componentes nem de animação. Todas as páginas são estáticas.

| Página | Português | Inglês | Alemão |
| --- | --- | --- | --- |
| Empresa | `/` | `/en` | `/de` |
| Alemanha | `/alemanha` | `/en/alemanha` | `/de/alemanha` |
| Recrutamento | `/recrutamento` | `/en/recrutamento` | `/de/recrutamento` |
| Orçamento | `/orcamento` | `/en/orcamento` | `/de/orcamento` |

Existem também `/privacidade` e `/termos`, nas três línguas.

```bash
cd web
npm install
npm run dev
npm test
npm run build         # Vercel
npm run build:pages   # GitHub Pages, em web/out
```

- **Textos**: `web/src/i18n/pt.json`, `en.json` e `de.json`, com as mesmas chaves nos três.
- **Contactos e menu**: `web/src/lib/site.ts`.
- **Cor de cada área**: classes `.a-empresa`, `.a-alemanha`, `.a-recrutamento` e `.a-orcamento` em `web/src/app/globals.css`.
- **Transição entre páginas**: `web/src/components/Curtain.tsx`, com os desenhos em `sketches.ts`.
- **Formulários**: substituir `SEU_ID_AQUI` em `web/src/lib/form.ts` pelos endereços do Formspree (ver [docs/formspree-setup.md](docs/formspree-setup.md)). Até lá, o envio abre o programa de email.
- **Vercel**: *Root Directory* `web`. Ao ativar o domínio `marcoribeiroconstrucoes.pt`, definir `NEXT_PUBLIC_SITE_URL` com o endereço final e trocá-lo também em `build:pages`, no `web/package.json`.
- **GitHub Pages**: `.github/workflows/pages.yml`. Não tem os cabeçalhos de segurança nem as imagens otimizadas da Vercel. O endereço canónico aponta para a Vercel, para o Google não ver dois sites iguais.

---

## Dados Legais

- **Denominação Social**: Marco Paulo Ribeiro Unipessoal, Lda.
- **Marca Comercial**: MR Construções
- **NIF / NIPC**: 516590022
- **Alvará IMPIC**: n.º 113987
- **Sede**: Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal
- **Contactos**: +351 915 680 947 · `geral@marcoribeiroconstrucoes.pt` · `mr@marcoribeiroconstrucoes.pt`
- **Livro de Reclamações Eletrónico**: https://www.livroreclamacoes.pt
