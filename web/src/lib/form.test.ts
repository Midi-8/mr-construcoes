import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mailBody, payload } from './form.ts';

test('orçamento junta tipos de obra e ignora vazios e antisspam', () => {
  const data = payload('orcamento', [
    ['nome', ' Ana '], ['email', 'ana@example.com'], ['mensagem', '   '], ['_gotcha', ''],
    ['tipo_obra', 'Construção de raiz'], ['tipo_obra', 'Outro']
  ]);
  assert.equal(data.nome, 'Ana');
  assert.equal(data.tipo_obra, 'Construção de raiz, Outro');
  assert.equal(data._replyto, 'ana@example.com');
  assert.equal(data._subject, 'Pedido de orçamento - site: Construção de raiz, Outro (Ana)');
  assert.ok(!('mensagem' in data) && !('_gotcha' in data));
});

test('candidatura sem especialidade usa assunto geral e o email omite campos técnicos', () => {
  const data = payload('candidatura', [['telefone', '910000000']]);
  assert.equal(data._subject, 'Candidatura - site: Geral (Sem nome)');
  assert.equal(mailBody(data), 'telefone: 910000000\norigem: Candidatura\npolitica_privacidade: Aceite');
});
