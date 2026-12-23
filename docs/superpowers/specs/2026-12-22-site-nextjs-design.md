# Site MR Construções em Next.js: desenho

Data: 2026-12-22. Estado: aprovado pelo Vitor, com alojamento na Vercel.

## Intenção

O cliente gosta da identidade visual, mas acha o site cru. Quer mais vida: estilo revista, animações e transições suaves.

## Objetivos

- Quatro páginas: Empresa (inicial), Alemanha, Recrutamento e Orçamento. Mais Privacidade e Termos.
- Estilo revista: fotografias grandes sobre blocos de cor, títulos leves a sobrepor, texto em colunas, grelha assimétrica.
- Secção "Sobre nós" na página Empresa.
- Faixa "Construção e reabilitação de moradias" sem botões.
- "Obras em Portugal" em duas faixas horizontais contínuas, arrastáveis e com ampliação. Um só vídeo, na página Alemanha.
- Fonte Albert Sans, leve nos títulos, com palavras em itálico que entram mais tarde. O pedido é a Auren (Hasbi Creative), à espera de licença comercial.
- Português, inglês e alemão.

## Mantém-se

Logótipo, fotografia do topo, uma cor por área, cantos retos, botão WhatsApp redondo, seletor de idioma em itálico (no topo e, no fim da página, no canto do rodapé), comparador antes e depois, mapa da Alemanha (em 3D, parado, visto quase de cima, com a maquete de uma obra-tipo de betão armado a subir da terra na cidade escolhida e a trabalhar enquanto ela está escolhida), formulários.

## Fora do âmbito

- Scroll de ecrã inteiro ou scroll controlado por JavaScript.
- Murais horizontais fora de "Obras em Portugal".
- Factos novos sobre a empresa. "Sobre nós" usa só o que já está publicado, até o cliente enviar texto.
- Publicar. Só quando o Vitor pedir.

## Abordagens consideradas

| Abordagem | Resultado |
|---|---|
| Next.js na Vercel | Escolhida pelo Vitor. Pré-visualização por alteração. Uso comercial pede plano pago. |
| Next.js exportado para GitHub Pages | Sem custo, mas obriga a mudar a forma de publicar. |
| Manter HTML e só animar | Mais rápido, com transições limitadas e manutenção difícil. |

## Decisões de construção

- O projeto novo vive em `web/`. O site atual, na raiz, fica intacto até ser aprovada a troca.
- Cada idioma tem endereço próprio: `/` em português, `/en` e `/de` nos restantes. Todas as páginas são geradas na compilação.
- Os textos saem do objeto `T` de `js/site.js`, com as mesmas chaves.
- Movimento só com CSS e um observador pequeno. Dispensa biblioteca de animação.
- Mudança de página: um retângulo na cor da área de destino atravessa o ecrã.
- Fotografias abrem com máscara pouco antes de entrarem no ecrã. Títulos sobem palavra a palavra e repetem ao mudar de língua. Com `prefers-reduced-motion`, nada disto acontece.
- Depois da abertura, a página carrega todas as fotografias, para não haver espaços vazios num scroll rápido.
- Botões só com contorno, que se enchem com a cor da área.
- Sem JavaScript, todo o conteúdo continua visível.
