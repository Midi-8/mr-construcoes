# MR Construções — Website Institucional

Website institucional da **MR Construções** (*Marco Paulo Ribeiro Unipessoal, Lda.*), empresa de construção e reabilitação de habitações unifamiliares em Portugal e de carpintaria de cofragem e estruturas em betão armado na Alemanha.

Aplicação estática de elevada performance em **Next.js (App Router)**, **React** e **TypeScript**, multilingue (**PT / EN / DE**), sem cookies de rastreio e com tipografia otimizada sem pedidos externos ao Google em produção (conformidade com o RGPD).

O projeto vive em `web/`. Cada push para `main` publica o site em dois destinos:

- **Vercel** (principal): https://mr-construcoes-site.vercel.app
- **GitHub Pages** (exportação estática): https://midi-8.github.io/mr-construcoes/

---

## Páginas e Idiomas

| Página | Português | Inglês | Alemão |
| --- | --- | --- | --- |
| Empresa | `/` | `/en` | `/de` |
| Alemanha | `/alemanha` | `/en/alemanha` | `/de/alemanha` |
| Recrutamento | `/recrutamento` | `/en/recrutamento` | `/de/recrutamento` |
| Orçamento | `/orcamento` | `/en/orcamento` | `/de/orcamento` |
| Política de Privacidade | `/privacidade` | `/en/privacidade` | `/de/privacidade` |
| Termos e Condições | `/termos` | `/en/termos` | `/de/termos` |

---

## Estrutura do Repositório

```text
mr-construcoes/
├── .github/workflows/
│   └── pages.yml               Publicação automática da exportação estática no GitHub Pages
├── docs/
│   └── formspree-setup.md      Guia de configuração do Formspree, anti-spam e DNS (SPF/DKIM/DMARC)
└── web/
    ├── next.config.ts          Rewrites PT na raiz, cabeçalhos CSP/segurança e modo export para Pages
    ├── public/                 Vídeo de obra, imagens Open Graph, ícones PWA e site.webmanifest
    └── src/
        ├── app/
        │   ├── globals.css     Sistema visual editorial, grelha, cores por área e animações CSS
        │   ├── robots.ts       Geração de robots.txt
        │   ├── sitemap.ts      Mapa XML multilingue com hreflang
        │   └── [lang]/         Rotas estáticas geradas para pt, en e de
        ├── components/
        │   ├── BeforeAfter.tsx Comparador interativo Antes / Depois (rato, toque e teclado)
        │   ├── CityMap.tsx     Mapa 3D interativo da Alemanha com maquetes animadas por cidade
        │   ├── Curtain.tsx     Transição entre páginas na cor e desenho vetorial de cada área
        │   ├── Film.tsx        Reprodutor de vídeo sem som com pausa automática fora do ecrã
        │   ├── Footer.tsx      Rodapé institucional com seletor de idioma e botão de regresso ao topo
        │   ├── Form.tsx        Motor de formulários com validação acessível, honeypot e fallback mailto
        │   ├── Header.tsx      Cabeçalho fixo adaptativo e menu móvel
        │   ├── Legal.tsx       Layout numerado para Política de Privacidade e Termos e Condições
        │   ├── Reveal.tsx      Revelação progressiva de títulos e imagens com suporte a reduced-motion
        │   ├── Works.tsx       Mural contínuo em 3 faixas horizontais + modal com ficha técnica de obra
        │   └── ui.tsx          Componentes editoriais base (Title, Photo, Opener)
        ├── i18n/               Dicionários pt.json, en.json e de.json (chaves sincronizadas)
        ├── img/                Fotografias de obra otimizadas em WebP
        └── lib/                Geometria 3D/projeção d3-geo, maquetes, formulários, rotas e testes
```

---

## Desenvolvimento e Comandos

Todos os comandos correm dentro da pasta `web/`:

```bash
cd web
npm install
npm run dev           # Servidor local em http://localhost:3000
npm test              # Testes unitários (formulários, projeção 3D e maquetes)
npm run build         # Build de produção (Vercel)
npm run build:pages   # Exportação estática para GitHub Pages (web/out)
```

### Notas de Configuração
- **Textos e traduções**: `web/src/i18n/pt.json`, `en.json` e `de.json` partilham exatamente as mesmas chaves.
- **Contactos, SEO e rotas**: centralizados em `web/src/lib/site.ts`.
- **Identidade cromática por área**: classes `.a-empresa` (azul), `.a-alemanha` (laranja), `.a-recrutamento` (verde) e `.a-orcamento` (castanho) em `web/src/app/globals.css`.
- **Formulários**: substituir `SEU_ID_AQUI` em `web/src/lib/form.ts` pelos IDs do Formspree (ver [docs/formspree-setup.md](docs/formspree-setup.md)). Enquanto não estiverem configurados, a submissão abre o cliente de email com os dados preenchidos.
- **Domínio em produção**: definir `web` como *Root Directory* na Vercel. Ao ativar `marcoribeiroconstrucoes.pt`, configurar `NEXT_PUBLIC_SITE_URL` na Vercel e atualizar o URL em `build:pages` no `web/package.json`.

---

## Dados Legais

- **Denominação Social**: Marco Paulo Ribeiro Unipessoal, Lda.
- **Marca Comercial**: MR Construções
- **NIF / NIPC**: 516590022
- **Alvará IMPIC**: n.º 113987
- **Sede**: Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal
- **Contactos**: +351 915 680 947 · `geral@marcoribeiroconstrucoes.pt` · `mr@marcoribeiroconstrucoes.pt`
- **Livro de Reclamações Eletrónico**: https://www.livroreclamacoes.pt
