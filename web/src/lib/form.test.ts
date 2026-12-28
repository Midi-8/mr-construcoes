import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  confirmationSummary,
  FORM_FEATURES,
  hasUploadedFiles,
  mailBody,
  MAX_FILE_BYTES,
  payload,
  SPECIALTY_OTHER,
  validateForm,
  type ValidationMessages
} from './form.ts';

const MSG: ValidationMessages = {
  required: 'Campo obrigatório.',
  email: 'Email inválido.',
  phone: 'Telefone inválido.',
  types: 'Selecione um tipo de intervenção.',
  contact: 'Indique telefone ou email.',
  fileType: 'Formato inválido.',
  fileSize: 'Ficheiro demasiado grande.'
};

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

test('opções preparadas estão todas desativadas por defeito', () => {
  assert.deepEqual(FORM_FEATURES, {
    optionalContact: false,
    specialtyListWithOther: false,
    cvAttachment: false,
    projectAttachments: false
  });
});

test('validação por defeito assinala campos obrigatórios e formatos inválidos em orçamento e candidatura', () => {
  const orcErrs = validateForm('orcamento', [['email', 'invalido'], ['telefone', '123']], MSG);
  assert.equal(orcErrs.nome, MSG.required);
  assert.equal(orcErrs.localizacao, MSG.required);
  assert.equal(orcErrs.email, MSG.email);
  assert.equal(orcErrs.telefone, MSG.phone);
  assert.equal(orcErrs.tipo_obra, MSG.types);
  assert.equal(orcErrs.mensagem, MSG.required);

  const orcOk = validateForm('orcamento', [
    ['nome', 'Carlos'],
    ['localizacao', 'Famalicão'],
    ['email', 'carlos@example.pt'],
    ['telefone', '+351 912 345 678'],
    ['tipo_obra', 'Estruturas e construção civil'],
    ['mensagem', 'Moradia unifamiliar.']
  ], MSG);
  assert.deepEqual(orcOk, {});

  const candErrs = validateForm('candidatura', [['nome', '   ']], MSG);
  assert.equal(candErrs.nome, MSG.required);
  assert.equal(candErrs.telefone, MSG.required);
  assert.equal(candErrs.residencia, MSG.required);
  assert.equal(candErrs.especialidade, MSG.required);
  assert.equal(candErrs.experiencia, MSG.required);
  assert.equal(candErrs.disponibilidade, MSG.required);
  assert.equal(candErrs.mercado, MSG.required);
});

test('confirmação de envio gera resumo claro para orçamento e candidatura', () => {
  const orc = payload('orcamento', [
    ['nome', 'Marta'], ['localizacao', 'Porto'], ['tipo_obra', 'Reabilitação e remodelação']
  ]);
  assert.deepEqual(confirmationSummary('orcamento', orc), {
    subject: 'Pedido de orçamento - site: Reabilitação e remodelação (Marta)',
    detail: 'Marta · Reabilitação e remodelação · Porto'
  });

  const cand = payload('candidatura', [
    ['nome', 'João'], ['especialidade', 'Carpinteiro de Cofragem'], ['mercado', 'Alemanha']
  ]);
  assert.deepEqual(confirmationSummary('candidatura', cand), {
    subject: 'Candidatura - site: Carpinteiro de Cofragem (João)',
    detail: 'João · Carpinteiro de Cofragem · Alemanha'
  });
});

test('opção preparada optionalContact aceita apenas email ou apenas telefone', () => {
  const features = { ...FORM_FEATURES, optionalContact: true };
  const base: [string, string][] = [
    ['nome', 'Rui'], ['localizacao', 'Braga'], ['tipo_obra', 'Construção de raiz'], ['mensagem', 'Obra nova']
  ];

  const neither = validateForm('orcamento', base, MSG, features);
  assert.equal(neither.email, MSG.contact);
  assert.equal(neither.telefone, MSG.contact);

  const onlyEmail = validateForm('orcamento', [...base, ['email', 'rui@example.pt']], MSG, features);
  assert.deepEqual(onlyEmail, {});

  const onlyPhone = validateForm('orcamento', [...base, ['telefone', '915680947']], MSG, features);
  assert.deepEqual(onlyPhone, {});
});

test('opção preparada specialtyListWithOther exige detalhe quando selecionada "Outra" e formata payload', () => {
  const features = { ...FORM_FEATURES, specialtyListWithOther: true };
  const base: [string, string][] = [
    ['nome', 'Pedro'], ['telefone', '912345678'], ['residencia', 'Guimarães'],
    ['especialidade', SPECIALTY_OTHER], ['experiencia', '3-5'], ['disponibilidade', 'Imediata'], ['mercado', 'Alemanha']
  ];

  const missingOther = validateForm('candidatura', base, MSG, features);
  assert.equal(missingOther.especialidade_outra, MSG.required);

  const filled = [...base, ['especialidade_outra', 'Gruista'] as [string, string]];
  assert.deepEqual(validateForm('candidatura', filled, MSG, features), {});

  const data = payload('candidatura', filled);
  assert.equal(data.especialidade, 'Outra: Gruista');
  assert.ok(!('especialidade_outra' in data));
  assert.equal(data._subject, 'Candidatura - site: Outra: Gruista (Pedro)');
});

test('opções preparadas de anexos (CV e plantas/fotos) validam formato, limite de 5 MB e presença de ficheiros', () => {
  const features = { ...FORM_FEATURES, cvAttachment: true, projectAttachments: true };
  const candBase: [string, string][] = [
    ['nome', 'Tiago'], ['telefone', '912345678'], ['residencia', 'Porto'],
    ['especialidade', 'Carpinteiro'], ['experiencia', '5-10'], ['disponibilidade', 'Imediata'], ['mercado', 'Alemanha']
  ];

  const badExt = validateForm('candidatura', [...candBase, ['cv', { name: 'cv.exe', size: 1024 }]], MSG, features);
  assert.equal(badExt.cv, MSG.fileType);

  const tooBig = validateForm('candidatura', [...candBase, ['cv', { name: 'cv.pdf', size: MAX_FILE_BYTES + 1 }]], MSG, features);
  assert.equal(tooBig.cv, MSG.fileSize);

  const validCvEntries: [string, string | { name: string; size: number }][] = [
    ...candBase,
    ['cv', { name: 'cv-tiago.pdf', size: 204800 }]
  ];
  assert.deepEqual(validateForm('candidatura', validCvEntries, MSG, features), {});
  assert.equal(hasUploadedFiles(validCvEntries), true);
  assert.equal(payload('candidatura', validCvEntries).cv, 'cv-tiago.pdf (200 KB)');

  const orcBase: [string, string][] = [
    ['nome', 'Inês'], ['localizacao', 'Famalicão'], ['email', 'ines@example.pt'],
    ['telefone', '912345678'], ['tipo_obra', 'Construção de raiz'], ['mensagem', 'Envio planta']
  ];
  const validPlanEntries: [string, string | { name: string; size: number }][] = [
    ...orcBase,
    ['anexos', { name: 'planta.pdf', size: 512000 }],
    ['anexos', { name: 'terreno.webp', size: 102400 }]
  ];
  assert.deepEqual(validateForm('orcamento', validPlanEntries, MSG, features), {});
  assert.equal(payload('orcamento', validPlanEntries).anexos, 'planta.pdf (500 KB), terreno.webp (100 KB)');
});
