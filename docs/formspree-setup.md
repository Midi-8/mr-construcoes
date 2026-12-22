# Guia de Configuração — Formspree e Emails (MR Construções)

Este guia descreve os passos manuais necessários para ativar o envio real dos dois formulários do website (**Orçamento** em `index.html` e **Candidatura** em `index.html#recrutamento`) e validar as caixas de email da empresa.

---

## 1. Criar conta e formulários no Formspree

1. Aceda a [https://formspree.io](https://formspree.io) e crie uma conta (recomenda-se registar com `geral@marcoribeiroconstrucoes.pt` ou associar esse endereço como destinatário).
2. No painel do Formspree, crie **dois formulários distintos**:
   - **Formulário 1:** `Orçamento` → destino: `geral@marcoribeiroconstrucoes.pt`
   - **Formulário 2:** `Candidatura` → destino: `geral@marcoribeiroconstrucoes.pt`
3. **Confirmar o email de destino:**
   - O Formspree envia um email de verificação para `geral@marcoribeiroconstrucoes.pt` (na configuração do email de destino ou no primeiro envio).
   - Abra a caixa `geral@marcoribeiroconstrucoes.pt`, verifique também a pasta **Spam / Lixo eletrónico** caso não apareça na Caixa de Entrada, e clique na ligação de confirmação do Formspree.
   - Sem esta confirmação, as submissões não serão entregues.

---

## 2. Ativar proteção anti-spam e domínio permitido

Em **cada um dos dois formulários**, abra o separador **Settings**:

1. **Formshield / Honeypot (`_gotcha`):**
   - Mantenha a proteção anti-spam nativa (Formshield) ativa.
   - O código em `js/site.js` já protege os formulários com honeypot invisível (`_honey` no HTML + `_gotcha` injetado e enviado no pedido para o Formspree).
2. **Domínio permitido (*Allowed Domains*):**
   - Se o plano Formspree o permitir, restrinja o envio aos domínios autorizados:
     - `marcoribeiroconstrucoes.pt`
     - `www.marcoribeiroconstrucoes.pt`
     - *(Opcional durante testes em GitHub Pages: `midi-8.github.io`; remover quando estiver só em domínio próprio).*
3. **Nota importante sobre reCAPTCHA / hCaptcha:**
   - Os formulários enviam por AJAX (`fetch` com `Accept: application/json`) e o site tem uma política **CSP** estrita (`script-src 'self'`).
   - **Não ative um reCAPTCHA/hCaptcha customizado sem widget no HTML**, caso contrário o Formspree rejeitará as submissões AJAX por falta do token. Use o **Formshield nativo + `_gotcha` + Domínio Permitido**. Caso no futuro queiram adicionar widget visual reCAPTCHA ou hCaptcha, será necessário atualizar também o HTML e a diretiva `script-src` da CSP.

---

## 3. Copiar os IDs e colar no código

Em cada formulário do Formspree, no separador **Integration**, copie o endpoint no formato:

```text
https://formspree.io/f/<ID>
```

Substitua apenas os dois valores `SEU_ID_AQUI` em `js/site.js` (linhas 14–15):

```js
var FORM_ENDPOINT_ORCAMENTO = 'https://formspree.io/f/<ID_ORCAMENTO>';
var FORM_ENDPOINT_CANDIDATURA = 'https://formspree.io/f/<ID_CANDIDATURA>';
```

> **Segurança:** os IDs de endpoint do Formspree são públicos por natureza (equivalentes a um URL de submissão). Nunca coloque chaves privadas nem API keys de conta no código front-end.

---

## 4. Nota sobre anexos (CV) no formulário de Candidatura

- O formulário de candidatura (`#apply-form` em `index.html`) **não inclui atualmente campo de upload de ficheiro (`<input type="file">`)** — recolhe os dados estruturados (nome, telefone/WhatsApp, residência, especialidade, experiência, disponibilidade, mercado e notas opcionais).
- Esta estrutura funciona perfeitamente no **plano gratuito do Formspree**.
- **Limitação do Formspree:** o envio de anexos (PDF/DOCX de CV) só é suportado em planos pagos do Formspree e exige envio em `multipart/form-data` (em vez de JSON).
- **Alternativa recomendada sem custos:** caso pretendam receber CVs, basta indicar aos candidatos (na resposta automática ou futuramente no texto de apoio) que podem enviar o CV diretamente para `geral@marcoribeiroconstrucoes.pt` ou via WhatsApp, ou colar uma ligação (LinkedIn / Google Drive) no campo *Notas / Experiência*.

---

## 5. Testar os formulários após colocar os IDs

1. Abra a página principal (`index.html#orcamento`), preencha o formulário **Orçamento** com dados de teste e clique em **Pedir orçamento**:
   - Confirme que o botão fica desativado com *"A enviar…"* durante o pedido.
   - Confirme a mensagem verde: *"Pedido enviado. Entraremos em contacto brevemente."*
   - Confirme a receção do email em `geral@marcoribeiroconstrucoes.pt` com assunto `Pedido de orçamento - site: ...` e verifique se clicar em **Responder** aponta para o email do cliente (`_replyto`).
2. Abra a página principal no capítulo de recrutamento (`index.html#candidatura`), preencha o formulário **Candidatura** com dados de teste e clique em **Enviar candidatura**:
   - Confirme a mensagem verde: *"Candidatura enviada. Entraremos em contacto brevemente."*
   - Confirme a receção do email em `geral@marcoribeiroconstrucoes.pt` com assunto `Candidatura - site: ...`.
3. Teste ainda a validação sem preencher campos obrigatórios (deve focar o primeiro campo em falta e mostrar *"Preencha todos os campos obrigatórios."*).

---

## 6. Verificação das caixas de email e DNS (SPF / DKIM / DMARC)

Antes do lançamento final, valide ambas as caixas institucionais:
- `geral@marcoribeiroconstrucoes.pt`
- `mr@marcoribeiroconstrucoes.pt`

Checklist:
1. **Receção:** envie um email a partir de uma conta externa (ex.: Gmail pessoal) para cada uma das duas caixas e confirme que chega à Caixa de Entrada.
2. **Envio e Spam:** responda a partir de cada caixa para a conta externa e confirme que não cai em **Spam / Lixo eletrónico**.
3. **Autenticação DNS do domínio `marcoribeiroconstrucoes.pt`:** confirme no painel do fornecedor de DNS/email que existem registos válidos para:
   - **SPF** (registo `TXT`, ex.: `v=spf1 include:<fornecedor> ~all`)
   - **DKIM** (chave pública ativa no painel de email / DNS)
   - **DMARC** (registo `TXT` em `_dmarc.marcoribeiroconstrucoes.pt`, ex.: `v=DMARC1; p=quarantine; rua=mailto:geral@marcoribeiroconstrucoes.pt` ou `p=none` na fase inicial de monitorização)
4. Pode testar a entregabilidade rapidamente enviando um email de teste de cada caixa para [https://www.mail-tester.com](https://www.mail-tester.com) (pontuação alvo >= 9/10).
