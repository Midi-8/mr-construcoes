# MR Construções - Website Institucional

Website institucional da **MR Construções** (*Marco Paulo Ribeiro Unipessoal, Lda.*), empresa de construção e reabilitação de habitações em Portugal com equipas especializadas em carpintaria de cofragem e estruturas em betão armado na Alemanha.

Projeto estático de elevada performance, multilingue (**PT / EN / DE**), sem cookies de rastreio e com tipografia alojada localmente em conformidade com o RGPD.

O repositório tem duas versões:

- **Raiz**: site estático, publicado no GitHub Pages a partir de `main`.
- **`web/`**: nova versão em Next.js, preparada para a Vercel. Substitui a da raiz quando for aprovada.

---

## Nova versão (`web/`)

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
npm run build
```

- **Textos**: `web/src/i18n/pt.json`, `en.json` e `de.json`, com as mesmas chaves nos três.
- **Contactos e menu**: `web/src/lib/site.ts`.
- **Cor de cada área**: classes `.a-empresa`, `.a-alemanha`, `.a-recrutamento` e `.a-orcamento` em `web/src/app/globals.css`.
- **Transição entre páginas**: `web/src/components/Curtain.tsx`, com os desenhos em `sketches.ts`.
- **Formulários**: substituir `SEU_ID_AQUI` em `web/src/lib/form.ts` pelos endereços do Formspree. Até lá, o envio abre o programa de email.
- **Vercel**: definir `web` como *Root Directory* e `NEXT_PUBLIC_SITE_URL` com o endereço final.

---

## Arquitetura e Estrutura (versão estática)

```text
mr-construcoes/
├── index.html                  Página única com quatro capítulos (Empresa, Alemanha, Recrutamento, Orçamento)
├── alemanha.html               Redirecionamento para index.html#alemanha (ligações antigas)
├── recrutamento.html           Redirecionamento para index.html#recrutamento (ligações antigas)
├── privacidade.html            Política de Privacidade (RGPD)
├── termos.html                 Termos e Condições, Aviso Legal e Resolução Alternativa de Litígios (RAL)
├── css/
│   ├── site.css                Sistema visual principal (tokens, layout, animações, responsivo, @font-face local)
│   └── germany-map.css         Estilos compilados do componente de mapa da Alemanha
├── js/
│   ├── site.js                 Motor unificado (i18n PT/EN/DE, comparador antes/depois, murais, lightbox, formulários)
│   └── germany-map.js          Bundle compilado do mapa interativo 2D da Alemanha
├── src/
│   └── germany-map/            Código-fonte React + TypeScript + d3-geo + Framer Motion do mapa da Alemanha
├── fonts/
│   ├── inter-latin.woff2       Tipografia variável Inter (300-600, alojamento local)
│   └── inter-latin-ext.woff2   Extensão latina da tipografia Inter
├── imagens/                    Fotografias otimizadas em WebP, ícones PWA e miniaturas Open Graph (JPEG 1200x630)
├── videos/                     Registos reais em obra na Alemanha (MP4 H.264 otimizados com fast-start)
├── docs/
│   └── formspree-setup.md      Guia passo a passo de configuração Formspree, anti-spam e emails (SPF/DKIM/DMARC)
├── scripts/
│   └── optimize-images.mjs     Script reutilizável de otimização WebP a partir de originais de alta resolução (sharp)
├── robots.txt                  Diretivas de indexação para motores de busca
├── sitemap.xml                 Mapa XML das páginas ativas
└── site.webmanifest            Manifesto PWA e metadados móveis
```

---

## Principais Características

### Experiência e Design
- **Hero**: Fotografia de obra real, horizontal (`hero-obra-alemanha.webp`) e vertical para ecrãs em retrato (`hero-obra-alemanha-mobile.webp`) via `<picture>`, com um título curto e um só botão, "Pedir orçamento".
- **Cor por capítulo**: Uma cor por área, tirada do logótipo (azul: início, Empresa e páginas legais; laranja: Alemanha; verde: Recrutamento; castanho: Orçamento), através dos tokens `--accent`, `--bright`, `--tint` e `--rule` em `css/site.css`.
- **Regras visuais**: Cantos retos (exceção: botão WhatsApp), sem sombras, fundo branco, texto sem maiúsculas espaçadas, ícones `.ico` em grelha 24 com traço 2.
- **Comparador Antes / Depois**: Controlo direto por toque, rato e teclado com inércia suave.
- **Murais Contínuos Infinitos**: Carrosséis horizontais multi-linha em loop contínuo (Portugal no capítulo Empresa; 2 linhas de fotos e vídeos reais no capítulo Alemanha), com suporte para arrasto, trackpad, scroll e ampliação em Lightbox acessível (`<dialog>`).
- **Mapa Interativo 2D da Alemanha**: Desenvolvido em React, TypeScript, `d3-geo` (`geoMercator`) e Framer Motion, com as 6 zonas reais de atuação (Hamburgo, Berlim, Munique, Düsseldorf, Dortmund e Brémen), arcos entre cidades e sincronização bidirecional com a lista lateral e o seletor de idioma. O bundle só carrega quando a secção se aproxima do ecrã.
- **Internacionalização (PT / EN / DE)**: Tradução integral de conteúdos, atributos ARIA, metadados e links contextuais de WhatsApp/email, com persistência técnica via `localStorage` e parâmetro `?lang=`. Cada texto existe em dois sítios: português no HTML e objeto `T` (pt, en, de) em `js/site.js`; alterar sempre ambos.

### Performance, Segurança e Conformidade
- **Tipografia Local (Zero Pedidos Externos)**: Fonte `Inter` servida localmente em `.woff2`, eliminando chamadas a servidores externos de fontes (maior velocidade LCP e conformidade estrita com o RGPD em Portugal e na Alemanha).
- **Política de Segurança (CSP)**: `Content-Security-Policy` restritiva (`script-src 'self'`, `font-src 'self'`, `object-src 'none'`, `base-uri 'self'`), `referrer="strict-origin-when-cross-origin"` e `rel="noopener noreferrer"` em todas as ligações externas.
- **Privacidade e Enquadramento Legal**: Zero cookies de analítica ou publicidade; páginas dedicadas de [Política de Privacidade](privacidade.html) (RGPD) e [Termos e Condições](termos.html) com divulgação obrigatória das entidades RAL (Lei n.º 144/2015) e ligação ao Livro de Reclamações Eletrónico.
- **SEO Técnico**: Metadados completos (`canonical`, `hreflang` PT/EN/DE, Open Graph com imagens `1200x630` em JPEG, Twitter Cards), dados estruturados JSON-LD (`GeneralContractor`, `Service`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`.

---

## Desenvolvimento e Compilação

### Visualização Local
O website publicado é 100% estático e pode ser servido diretamente a partir da raiz do repositório:

```bash
python3 -m http.server 8000
```

Aceder em `http://localhost:8000`.

### Recompilar o Mapa da Alemanha
O componente do mapa em `src/germany-map/` é compilado com Vite e TypeScript para `js/germany-map.js` e `css/germany-map.css`:

```bash
npm install
npm run build:map
```

---

## Configuração Antes de Produção

1. **Endpoints dos Formulários (Formspree)**: Em `js/site.js`, substituir os identificadores provisórios em `FORM_ENDPOINT_ORCAMENTO` e `FORM_ENDPOINT_CANDIDATURA` pelos endpoints reais criados no Formspree (ver guia completo em [docs/formspree-setup.md](docs/formspree-setup.md)). Enquanto não estiverem configurados, os formulários utilizam fallback seguro via `mailto:`.
2. **Ativação do Domínio Próprio (`marcoribeiroconstrucoes.pt`)**: Substituir todas as ocorrências marcadas com `SEO_BASE_URL` (`https://midi-8.github.io/mr-construcoes` -> `https://marcoribeiroconstrucoes.pt`) nos ficheiros HTML, `robots.txt` e `sitemap.xml`.
3. **Cabeçalhos HTTP de Segurança**: Ao associar o domínio próprio (recomendado via Cloudflare), configurar cabeçalhos HTTP `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` e `Permissions-Policy`.

---

## Dados Legais

- **Denominação Social**: Marco Paulo Ribeiro Unipessoal, Lda.
- **Marca Comercial**: MR Construções
- **NIF / NIPC**: 516590022
- **Alvará IMPIC**: n.º 113987
- **Sede**: Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal
- **Contactos**: +351 915 680 947 · `geral@marcoribeiroconstrucoes.pt` · `mr@marcoribeiroconstrucoes.pt`
- **Livro de Reclamações Eletrónico**: https://www.livroreclamacoes.pt
